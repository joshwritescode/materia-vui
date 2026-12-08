import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import App from '../playground/src/App.vue'
import { DOCS } from '../playground/src/registry'
import { STORAGE_KEY } from '../playground/src/theme'

describe('playground component explorer', () => {
  let warn: ReturnType<typeof vi.spyOn>
  let error: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    window.localStorage.clear()
    window.history.replaceState(null, '', '/')
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    error = vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  const messages = () => [...warn.mock.calls, ...error.mock.calls].map((c) => String(c[0]))

  it('lists every component and renders each demo without Vue warnings', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    const items = wrapper.findAll('.docs-nav-item')
    expect(items.map((i) => i.text())).toEqual(DOCS.map((d) => d.name))
    expect(DOCS).toHaveLength(45)

    for (const [i, doc] of DOCS.entries()) {
      await items[i].trigger('click')
      await vi.waitFor(async () => {
        await flushPromises()
        expect(wrapper.find('.docs-stage').element.children.length).toBeGreaterThan(0)
      })
      expect(wrapper.find('.docs-title').text()).toBe(doc.name)
      // The first entry is already active on load, so clicking it doesn't touch the URL.
      if (i > 0) expect(new URLSearchParams(window.location.search).get('c')).toBe(doc.id)
      expect(messages(), `while rendering ${doc.name}`).toEqual([])
    }
    wrapper.unmount()
  })

  it('shows the Vue code snippet on the Code tab', async () => {
    window.history.replaceState(null, '', '/?c=slider')
    const wrapper = mount(App, { attachTo: document.body })
    expect(wrapper.find('.docs-title').text()).toBe('Slider')
    const codeTab = wrapper.findAll('[role="tab"]').find((t) => t.text() === 'Code')!
    await codeTab.trigger('mousedown', { button: 0 })
    await codeTab.trigger('focus')
    await nextTick()
    const code = wrapper.find('.docs-code-panel .docs-code').text()
    expect(code).toContain("from '@joshbrowndev/materia-vui'")
    expect(code).toContain('v-model="speed"')
    wrapper.unmount()
  })

  it('applies and persists window corner colors from the theme select', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    const root = document.documentElement.style
    expect(root.getPropertyValue('--mako-win-tl')).toBe('#0000b0')

    const vm = wrapper.findComponent({ name: 'Select' })
    vm.vm.$emit('update:modelValue', 'crimson')
    await nextTick()
    expect(root.getPropertyValue('--mako-win-tl')).toBe('#941628')
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!).tl).toEqual({ r: 148, g: 22, b: 40 })
    wrapper.unmount()
  })

  it('filters components in the Ctrl+K search dialog', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))
    await flushPromises()
    const input = document.querySelector<HTMLInputElement>('input[aria-label="Search components"]')!
    expect(input).toBeTruthy()
    input.value = 'menu'
    input.dispatchEvent(new Event('input'))
    await flushPromises()
    const results = [...document.querySelectorAll('.docs-search-results .mako-list-item')].map((e) => e.textContent?.trim())
    // Name matches first, then description matches.
    expect(results.slice(0, 4)).toEqual(['Context Menu', 'Dropdown Menu', 'Menubar', 'Navigation Menu'])
    expect(results).not.toContain('Badge')
    wrapper.unmount()
  })
})
