<script setup lang="ts">
import { cx } from '../composables/utils';
import { playSound, type SoundName } from '../composables/sound';

export type ButtonVariant = 'window' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  /** `window` is the framed bevel button, `ghost` a borderless command, and `destructive` has red text and plays the error sound. */
  variant?: ButtonVariant;
  /** Button size. */
  size?: ButtonSize;
  /** Disable the button. It can’t be clicked or focused and plays no sound. */
  disabled?: boolean;
  /** Native button type, for use in forms. */
  type?: 'button' | 'submit' | 'reset';
  /** Override click sound effect, or pass `false` to silence. */
  sound?: SoundName | false;
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'window',
  size: 'md',
  type: 'button',
  sound: undefined,
});

const emit = defineEmits<{ click: [event: MouseEvent] }>();

function onClick(event: MouseEvent) {
  if (props.sound !== false) {
    playSound(props.sound ?? (props.variant === 'destructive' ? 'error' : 'confirm'));
  }
  emit('click', event);
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cx(
        'mako-button',
        variant === 'ghost' && 'mako-button--ghost',
        variant === 'destructive' && 'mako-button--destructive',
        size !== 'md' && `mako-button--${size}`,
      )
    "
    @click="onClick"
  >
    <slot />
  </button>
</template>
