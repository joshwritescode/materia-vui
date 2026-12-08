<script setup lang="ts">
import { DialogContent, DialogOverlay, DialogPortal, injectDialogRootContext } from 'reka-ui';
import { MakoTransition } from '../composables/presence';
import { cx } from '../composables/utils';
import { injectDrawerSide } from './drawer-context';

export interface DrawerContentProps {
  /** Drop the window chrome (useful for stacking your own Windows inside). */
  frameless?: boolean;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<DrawerContentProps>(), { frameless: false });
const ctx = injectDialogRootContext();
const side = injectDrawerSide();
</script>

<template>
  <DialogPortal>
    <MakoTransition>
      <DialogOverlay v-if="ctx.open.value" force-mount class="mako-drawer-backdrop" />
    </MakoTransition>
    <MakoTransition>
      <DialogContent
        v-if="ctx.open.value"
        force-mount
        v-bind="$attrs"
        :data-side="side ?? 'right'"
        :class="cx(frameless ? 'mako-drawer-content--frameless' : 'mako-window', 'mako-drawer-content')"
      >
        <slot />
      </DialogContent>
    </MakoTransition>
  </DialogPortal>
</template>
