<script setup lang="ts">
import { DialogContent, DialogOverlay, DialogPortal, injectDialogRootContext } from 'reka-ui';
import { MakoTransition } from '../composables/presence';

export interface DialogContentProps {
  /** Dim the page behind the dialog. */
  showBackdrop?: boolean;
}

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<DialogContentProps>(), { showBackdrop: true });
const ctx = injectDialogRootContext();
</script>

<template>
  <DialogPortal>
    <MakoTransition>
      <DialogOverlay v-if="showBackdrop && ctx.open.value" force-mount class="mako-dialog-backdrop" />
    </MakoTransition>
    <MakoTransition>
      <DialogContent v-if="ctx.open.value" force-mount v-bind="$attrs" class="mako-window mako-dialog-content">
        <slot />
      </DialogContent>
    </MakoTransition>
  </DialogPortal>
</template>
