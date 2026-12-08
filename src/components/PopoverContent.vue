<script setup lang="ts">
import { injectPopoverRootContext, PopoverContent, PopoverPortal } from 'reka-ui';
import { MakoTransition } from '../composables/presence';

export interface PopoverContentProps {
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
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
