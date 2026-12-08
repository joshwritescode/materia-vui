import { inject, provide, type InjectionKey } from 'vue';

const ComboboxIdKey: InjectionKey<string> = Symbol('MakoComboboxInputId');

export function provideComboboxInputId(id: string) {
  provide(ComboboxIdKey, id);
}

export function injectComboboxInputId(): string | undefined {
  return inject(ComboboxIdKey, undefined);
}
