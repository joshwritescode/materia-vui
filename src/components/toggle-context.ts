import { inject, provide, type InjectionKey } from 'vue';

export interface ToggleGroupContext {
  isPressed: (value: string) => boolean;
}

const ToggleGroupKey: InjectionKey<ToggleGroupContext> = Symbol('MakoToggleGroup');

export function provideToggleGroup(ctx: ToggleGroupContext) {
  provide(ToggleGroupKey, ctx);
}

export function injectToggleGroup(): ToggleGroupContext | null {
  return inject(ToggleGroupKey, null);
}
