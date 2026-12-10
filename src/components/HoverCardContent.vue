<script setup lang="ts">
import { HoverCardContent, HoverCardPortal, injectHoverCardRootContext } from 'reka-ui';
import { MakoTransition } from '../composables/presence';

export interface HoverCardContentProps {
  /** Preferred side of the trigger to place the content on. Flips when there isn't room. */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Distance in pixels between the trigger and the content. */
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
