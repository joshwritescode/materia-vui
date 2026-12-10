<script setup lang="ts">
import Gauge from './Gauge.vue';

export interface CharacterCardProps {
  /** Character name. Shown in red when HP is 0. */
  name: string;
  /** Character level. */
  level: number;
  /** Current HP. At 25% of `maxHp` or below it shows in yellow, at 0 in red. */
  hp: number;
  /** Maximum HP. */
  maxHp: number;
  /** Current MP. */
  mp: number;
  /** Maximum MP. */
  maxMp: number;
  /** EXP progress 0..100 for the 'next level' bar. */
  expPercent?: number;
  /** Limit gauge 0..100. */
  limitPercent?: number;
  /** Limit level shown next to the Limit gauge. */
  limitLevel?: number;
  /** Portrait image URL. For custom markup use the `portrait` slot. */
  portrait?: string;
}

withDefaults(defineProps<CharacterCardProps>(), { limitLevel: 1 });
</script>

<template>
  <div class="mako-character">
    <div class="mako-portrait">
      <slot name="portrait">
        <img v-if="portrait" :src="portrait" :alt="name" />
        <span v-else class="mako-muted">{{ name.slice(0, 2).toUpperCase() }}</span>
      </slot>
    </div>

    <div style="display: grid; gap: 1px">
      <div :class="hp <= 0 ? 'mako-red' : undefined">{{ name }}</div>
      <div style="display: grid; grid-template-columns: 32px 1fr; align-items: baseline; gap: 4px">
        <span class="mako-label">LV</span>
        <span class="mako-num">{{ level }}</span>
      </div>
      <Gauge variant="hp" label="HP" :value="hp" :max="maxHp" />
      <Gauge variant="mp" label="MP" :value="mp" :max="maxMp" />
    </div>

    <div v-if="expPercent !== undefined || limitPercent !== undefined" style="display: grid; gap: 6px">
      <Gauge
        v-if="expPercent !== undefined"
        variant="exp"
        label="next level"
        :value="expPercent"
        :max="100"
        :show-values="false"
        class="mako-gauge--indented"
      />
      <Gauge
        v-if="limitPercent !== undefined"
        variant="limit"
        :value="limitPercent"
        :max="100"
        :show-values="false"
        class="mako-gauge--indented"
      >
        <template #label>
          Limit level <span class="mako-num" style="margin-left: 4px">{{ limitLevel }}</span>
        </template>
      </Gauge>
    </div>
  </div>
</template>
