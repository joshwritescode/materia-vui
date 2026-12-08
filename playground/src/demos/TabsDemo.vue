<script setup lang="ts">
import { Tab, Tabs, TabsList, TabsPanel } from '@joshbrowndev/materia-vui';
</script>

<template>
  <div style="width: 100%; max-width: 460px">
    <Tabs default-value="use">
      <TabsList aria-label="Item tabs">
        <Tab value="use">Use</Tab>
        <Tab value="arrange">Arrange</Tab>
        <Tab value="key">Key Items</Tab>
      </TabsList>
      <TabsPanel value="use">
        <div class="mako-stat-row"><span>Hi-Potion</span><span class="mako-num">: 52</span></div>
        <div class="mako-stat-row"><span>Phoenix Down</span><span class="mako-num">: 7</span></div>
      </TabsPanel>
      <TabsPanel value="arrange">Sort by Field, Battle, Type, or Name.</TabsPanel>
      <TabsPanel value="key">Huge Materia · Lunar Harp · Keystone</TabsPanel>
    </Tabs>
  </div>
</template>
