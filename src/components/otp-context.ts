import { inject, provide, type ComputedRef, type InjectionKey } from 'vue';

export interface OTPContext {
  chars: ComputedRef<string[]>;
  activeIndex: ComputedRef<number | null>;
}

const OTPKey: InjectionKey<OTPContext> = Symbol('MakoOTP');

export function provideOTP(ctx: OTPContext) {
  provide(OTPKey, ctx);
}

export function injectOTP(): OTPContext {
  const ctx = inject(OTPKey, null);
  if (!ctx) throw new Error('InputOTPSlot must be used inside <InputOTP>.');
  return ctx;
}
