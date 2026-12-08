<script setup lang="ts">
import {
  Dialog,
  DialogBox,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@joshbrowndev/materia-vui';
</script>

<template>
  <div style="display: grid; gap: 20px; place-items: center; width: 100%; max-width: 460px">
    <Dialog>
      <DialogTrigger>Open Inn Dialog</DialogTrigger>
      <DialogContent>
        <DialogTitle>Innkeeper</DialogTitle>
        <DialogDescription>"...Welcome. It's 100 gil a night......"</DialogDescription>
        <div style="display: flex; gap: 18px">
          <DialogClose>Spend the night.</DialogClose>
          <DialogClose>Don't stay.</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
    <DialogBox
      speaker="Field Message"
      text="Received 'Sniper CR' ! Click to skip typewriter."
      typewriter
      style="width: 100%"
    />
  </div>
</template>
