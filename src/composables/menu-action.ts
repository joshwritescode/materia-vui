import { inject, provide, type InjectionKey } from 'vue';

type ActionHandler = (value: string) => void;
const MenuActionKey: InjectionKey<ActionHandler> = Symbol('MakoMenuAction');

export function provideMenuAction(handler: ActionHandler) {
  provide(MenuActionKey, handler);
}

export function injectMenuAction(): ActionHandler {
  return inject(MenuActionKey, () => {});
}
