<script setup lang="ts">
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Separator,
} from '@joshbrowndev/materia-vui';

const stock = [
  ['Potion', 50],
  ['Phoenix Down', 300],
  ['Tent', 500],
] as const;
</script>

<template>
  <Card style="width: 100%; max-width: 440px">
    <CardHeader>
      <div>
        <CardTitle>General Store</CardTitle>
        <CardDescription>What would you like to buy?</CardDescription>
      </div>
      <Badge variant="cyan">47957 G</Badge>
    </CardHeader>
    <Separator />
    <CardContent>
      <div v-for="[name, price] in stock" :key="name" class="mako-stat-row">
        <span>{{ name }}</span>
        <span class="mako-num">{{ price }}</span>
      </div>
    </CardContent>
    <CardFooter>
      <Button variant="ghost">Buy</Button>
      <Button variant="ghost">Sell</Button>
    </CardFooter>
  </Card>
</template>
