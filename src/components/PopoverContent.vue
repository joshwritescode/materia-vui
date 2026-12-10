<script setup lang="ts">
import { injectPopoverRootContext, PopoverContent, PopoverPortal } from 'reka-ui';
import { MakoTransition } from '../composables/presence';

export interface PopoverContentProps {
  /** Preferred side of the trigger to place the content on. Flips when there isn't room. */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Alignment against the trigger along the chosen side. */
  align?: 'start' | 'center' | 'end';
  /** Distance in pixels between the trigger and the content. */
  sideOffset?: number;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<PopoverContentProps>(), { side: 'bottom', align: 'center', sideOffset: 8 });
const ctx = injectPopoverRootContext();
</script>

<template>
  <PopoverPortal>
    <MakoTransition>
      <PopoverContent
        v-if="ctx.open.value"
        force-mount
        v-bind="$attrs"
        :side="side"
        :align="align"
        :side-offset="sideOffset"
        class="mako-window mako-popover-content"
      >
        <slot />
      </PopoverContent>
    </MakoTransition>
  </PopoverPortal>
</template>
