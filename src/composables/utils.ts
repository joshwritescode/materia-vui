import { computed, ref, type Ref, type WritableComputedRef } from 'vue';

/** Join truthy class names. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Returns '' when true so it renders as a bare data attribute, undefined otherwise. */
export function dataAttr(on: boolean | undefined | null): '' | undefined {
  return on ? '' : undefined;
}

/**
 * Controlled/uncontrolled state: reads the controlled value when the prop is not
 * `undefined`, otherwise keeps internal state seeded from `initial`. Writes always
 * call `onChange` (typically an `update:xxx` emit).
 */
export function useControllable<T>(
  controlled: () => T | undefined,
  initial: T,
  onChange: (value: T) => void,
): WritableComputedRef<T> {
  const inner = ref(initial) as Ref<T>;
  return computed({
    get: () => {
      const v = controlled();
      return v !== undefined ? v : inner.value;
    },
    set: (next: T) => {
      if (controlled() === undefined) inner.value = next;
      onChange(next);
    },
  });
}
