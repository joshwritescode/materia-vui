<script setup lang="ts">
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Window } from '@joshbrowndev/materia-vui';

const rows = [
  ['Hi-Potion', 'Restores 500 HP', 52],
  ['Phoenix Down', 'Restores life', 7],
  ['Elixir', 'Full HP & MP', 6],
] as const;
</script>

<template>
  <Window style="width: 100%; max-width: 500px">
    <Table>
      <TableHeader>
        <TableRow><TableHead>Item</TableHead><TableHead>Effect</TableHead><TableHead numeric>Qty</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="[item, effect, qty] in rows" :key="item">
          <TableCell>{{ item }}</TableCell>
          <TableCell>{{ effect }}</TableCell>
          <TableCell numeric>{{ qty }}</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </Window>
</template>
