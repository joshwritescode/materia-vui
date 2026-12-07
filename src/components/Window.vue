<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import { cx } from '../composables/utils'

export type WindowCorners = readonly [tl: string, tr: string, bl: string, br: string]

export interface WindowProps {
  /** Customize all four gradient corners like FF7's Config -> Window Color. */
  corners?: WindowCorners
  /** Tighter inner padding. */
  compact?: boolean
  /** No inner padding. */
  flush?: boolean
  /** Header title badge styling (e.g. Status, Config, Magic). */
  badge?: boolean
}

const props = defineProps<WindowProps>()

const cornerStyle = computed<CSSProperties | undefined>(() =>
  props.corners
    ? ({
        '--mako-win-tl': props.corners[0],
        '--mako-win-tr': props.corners[1],
        '--mako-win-bl': props.corners[2],
        '--mako-win-br': props.corners[3],
      } as CSSProperties)
    : undefined,
)
</script>

<template>
  <div
    :class="
      cx(
        'mako-window',
        compact && 'mako-window--compact',
        flush && 'mako-window--flush',
        badge && 'mako-window-badge',
      )
    "
    :style="cornerStyle"
  >
    <slot />
  </div>
</template>
