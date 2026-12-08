import { inject, provide, type InjectionKey, type Ref } from 'vue';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

const DrawerSideKey: InjectionKey<Ref<DrawerSide>> = Symbol('MakoDrawerSide');

export function provideDrawerSide(side: Ref<DrawerSide>) {
  provide(DrawerSideKey, side);
}

export function injectDrawerSide(): Ref<DrawerSide> | undefined {
  return inject(DrawerSideKey, undefined);
}
