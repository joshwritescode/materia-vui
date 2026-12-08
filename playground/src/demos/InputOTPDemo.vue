<script setup lang="ts">
import { ref } from 'vue';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot, Window } from '@joshbrowndev/materia-vui';

const code = ref('777');
const status = ref('Enter 6-digit Shinra code');

function onChange(next: string) {
  code.value = next;
  if (next.length < 6) status.value = `Entered: ${next || '-'}`;
}
</script>

<template>
  <div style="display: grid; gap: 12px; place-items: center">
    <Window>
      <div style="display: grid; gap: 10px">
        <span class="mako-field-label">Reactor Override Code</span>
        <InputOTP
          :model-value="code"
          :max-length="6"
          pattern="digits"
          aria-label="Reactor Override Code"
          @update:model-value="onChange"
          @complete="status = `Override accepted: ${$event}`"
        >
          <InputOTPGroup
            ><InputOTPSlot :index="0" /><InputOTPSlot :index="1" /><InputOTPSlot :index="2"
          /></InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup
            ><InputOTPSlot :index="3" /><InputOTPSlot :index="4" /><InputOTPSlot :index="5"
          /></InputOTPGroup>
        </InputOTP>
      </div>
    </Window>
    <span class="mako-muted">{{ status }}</span>
  </div>
</template>
