<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed, ref, watch, type VNodeChild } from 'vue';
import { playSound } from '../composables/sound';
import { SmallCaret } from './icons';
import Input from './Input.vue';
import Pagination from './Pagination.vue';
import Table from './Table.vue';
import TableBody from './TableBody.vue';
import TableCell from './TableCell.vue';
import TableHead from './TableHead.vue';
import TableHeader from './TableHeader.vue';
import TableRow from './TableRow.vue';
import Window from './Window.vue';

export interface DataTableColumn<Row> {
  key: keyof Row & string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'right';
  /** Custom cell renderer. Alternatively use the `cell-<key>` scoped slot. */
  render?: (row: Row) => VNodeChild;
}

const props = withDefaults(
  defineProps<{
    /** Columns to show: `key` and `header`, plus optional `sortable`, `align` and `render`. */
    columns: readonly DataTableColumn<T>[];
    /** Rows to show. */
    data: readonly T[];
    /** Key used for search filtering (defaults to the first column). */
    filterKey?: keyof T & string;
    /** Placeholder for the filter input. */
    filterPlaceholder?: string;
    /** Rows per page. */
    pageSize?: number;
  }>(),
  { filterPlaceholder: 'Filter...', pageSize: 5 },
);

defineSlots<Record<`cell-${string}`, (props: { row: T; value: unknown }) => unknown>>();

const query = ref('');
const sortKey = ref<(keyof T & string) | null>(null);
const sortDir = ref<'asc' | 'desc'>('asc');
const page = ref(1);

const searchField = computed(() => props.filterKey ?? props.columns[0]?.key);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  const field = searchField.value;
  if (!q || !field) return [...props.data];
  return props.data.filter((row) =>
    String(row[field] ?? '')
      .toLowerCase()
      .includes(q),
  );
});

const sorted = computed(() => {
  const key = sortKey.value;
  if (!key) return filtered.value;
  return [...filtered.value].sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'number' && typeof bv === 'number') {
      return sortDir.value === 'asc' ? av - bv : bv - av;
    }
    const cmp = String(av ?? '').localeCompare(String(bv ?? ''));
    return sortDir.value === 'asc' ? cmp : -cmp;
  });
});

const pageCount = computed(() => Math.max(1, Math.ceil(sorted.value.length / props.pageSize)));
const safePage = computed(() => Math.min(page.value, pageCount.value));
const rows = computed(() => sorted.value.slice((safePage.value - 1) * props.pageSize, safePage.value * props.pageSize));

watch(query, () => (page.value = 1));

function toggleSort(key: keyof T & string) {
  playSound('cursor');
  if (sortKey.value === key) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortKey.value = key;
    sortDir.value = 'asc';
  }
}

// Lets `render` return strings or VNodes in the template.
const RenderCell = (p: { content: VNodeChild }) => p.content;
RenderCell.props = ['content'];
</script>

<template>
  <div class="mako-datatable">
    <Window compact class="mako-datatable-toolbar">
      <Input
        v-model="query"
        :placeholder="filterPlaceholder"
        :aria-label="filterPlaceholder"
        style="max-width: 240px"
      />
      <span class="mako-muted">{{ sorted.length }} {{ sorted.length === 1 ? 'entry' : 'entries' }}</span>
    </Window>

    <Window compact style="padding: 6px 12px; overflow-x: auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead v-for="col in columns" :key="col.key" :style="{ textAlign: col.align ?? 'left' }">
              <button v-if="col.sortable" type="button" class="mako-datatable-sort" @click="toggleSort(col.key)">
                <span>{{ col.header }}</span>
                <SmallCaret v-if="sortKey === col.key" :width="11" :height="7" :flipped="sortDir === 'asc'" />
              </button>
              <template v-else>{{ col.header }}</template>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="rows.length > 0">
            <TableRow v-for="(row, idx) in rows" :key="idx">
              <TableCell v-for="col in columns" :key="col.key" :style="{ textAlign: col.align ?? 'left' }">
                <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                  <RenderCell v-if="col.render" :content="col.render(row)" />
                  <template v-else>{{ String(row[col.key] ?? '') }}</template>
                </slot>
              </TableCell>
            </TableRow>
          </template>
          <TableRow v-else>
            <TableCell :colspan="columns.length" class="mako-muted">No matching items.</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Window>

    <div v-if="pageCount > 1" class="mako-datatable-footer" style="margin-top: 8px">
      <Pagination :page-count="pageCount" :page="safePage" @update:page="page = $event" />
    </div>
  </div>
</template>
