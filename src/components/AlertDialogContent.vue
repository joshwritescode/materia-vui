<script setup lang="ts">
import { AlertDialogContent, AlertDialogOverlay, AlertDialogPortal, injectDialogRootContext } from 'reka-ui';
import { MakoTransition } from '../composables/presence';

defineOptions({ inheritAttrs: false });
// AlertDialogRoot provides the shared dialog context.
const ctx = injectDialogRootContext();
</script>

<template>
  <AlertDialogPortal>
    <MakoTransition>
      <AlertDialogOverlay v-if="ctx.open.value" force-mount class="mako-dialog-backdrop" />
    </MakoTransition>
    <MakoTransition>
      <AlertDialogContent v-if="ctx.open.value" force-mount v-bind="$attrs" class="mako-window mako-dialog-content">
        <slot />
      </AlertDialogContent>
    </MakoTransition>
  </AlertDialogPortal>
</template>
