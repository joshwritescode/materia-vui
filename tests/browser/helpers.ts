import { render } from '@testing-library/vue';
import { defineComponent } from 'vue';
import * as Mako from '../../src';

/**
 * Render an inline template with every library component registered. Unlike the jsdom
 * helper, this keeps Vue's real <Transition>, which Vue Test Utils stubs out by default.
 */
export function mount(template: string, setup: () => Record<string, unknown> = () => ({})) {
  const Harness = defineComponent({ components: { ...Mako } as never, setup, template });
  return render(Harness, { global: { stubs: { transition: false, 'transition-group': false } } });
}
