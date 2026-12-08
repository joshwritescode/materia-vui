<script setup lang="ts">
import { injectTooltipRootContext, TooltipContent, TooltipPortal } from 'reka-ui';
import { MakoTransition } from '../composables/presence';

export interface TooltipContentProps {
  side?: 'top' | 'right' | 'bottom' | 'left';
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
