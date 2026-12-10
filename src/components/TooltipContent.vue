<script setup lang="ts">
import { injectTooltipRootContext, TooltipContent, TooltipPortal } from 'reka-ui';
import { MakoTransition } from '../composables/presence';

export interface TooltipContentProps {
  /** Preferred side of the trigger to place the content on. Flips when there isn't room. */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Distance in pixels between the trigger and the content. */
  sideOffset?: number;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<TooltipContentProps>(), { side: 'top', sideOffset: 8 });
const ctx = injectTooltipRootContext();
</script>

<template>
  <TooltipPortal>
    <MakoTransition>
      <TooltipContent
        v-if="ctx.open.value"
        force-mount
        v-bind="$attrs"
        :side="side"
        :side-offset="sideOffset"
        class="mako-window mako-tooltip-content"
      >
        <slot />
      </TooltipContent>
    </MakoTransition>
  </TooltipPortal>
</template>
