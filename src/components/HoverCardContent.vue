<script setup lang="ts">
import { HoverCardContent, HoverCardPortal, injectHoverCardRootContext } from 'reka-ui';
import { MakoTransition } from '../composables/presence';

export interface HoverCardContentProps {
  side?: 'top' | 'right' | 'bottom' | 'left';
  sideOffset?: number;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<HoverCardContentProps>(), { side: 'bottom', sideOffset: 8 });
const ctx = injectHoverCardRootContext();
</script>

<template>
  <HoverCardPortal>
    <MakoTransition>
      <HoverCardContent
        v-if="ctx.open.value"
        force-mount
        v-bind="$attrs"
        :side="side"
        :side-offset="sideOffset"
        class="mako-window mako-hover-content"
      >
        <slot />
      </HoverCardContent>
    </MakoTransition>
  </HoverCardPortal>
</template>
