import { render } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import { defineComponent } from 'vue';
import * as Mako from '../../src';

/** Render an inline template with every library component registered. */
export function mount(template: string, setup: () => Record<string, unknown> = () => ({})) {
  const Harness = defineComponent({ components: { ...Mako } as never, setup, template });
  return { user: userEvent.setup(), ...render(Harness) };
}
