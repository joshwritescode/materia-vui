import { inject, provide, type InjectionKey, type Ref } from 'vue';

export interface NavContext {
  openId: Ref<string | null>;
}

const NavKey: InjectionKey<NavContext> = Symbol('MakoNavMenu');
const NavItemKey: InjectionKey<string> = Symbol('MakoNavMenuItem');

export const provideNav = (ctx: NavContext) => provide(NavKey, ctx);
export const injectNav = (): NavContext => inject(NavKey, { openId: { value: null } as Ref<string | null> });
export const provideNavItem = (id: string) => provide(NavItemKey, id);
export const injectNavItem = (): string => inject(NavItemKey, '');
