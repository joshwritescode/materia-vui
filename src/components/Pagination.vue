<script setup lang="ts">
import {
  PaginationEllipsis,
  PaginationList,
  PaginationListItem,
  PaginationNext,
  PaginationPrev,
  PaginationRoot,
} from 'reka-ui';
import { playSound } from '../composables/sound';
import { dataAttr, useControllable } from '../composables/utils';
import { ArrowLeft, ArrowRight } from './icons';

export interface PaginationProps {
  /** Total number of pages. */
  pageCount: number;
  /** Controlled current page, 1-based (use with `v-model:page`). */
  page?: number;
  /** Uncontrolled initial page (default: 1). */
  defaultPage?: number;
  /** Page buttons shown on each side of the current page before the rest collapse into an ellipsis. */
  siblingCount?: number;
  /** Accessible name for the pagination landmark. */
  ariaLabel?: string;
}

const props = withDefaults(defineProps<PaginationProps>(), {
  defaultPage: 1,
  siblingCount: 1,
  ariaLabel: 'Pagination',
});
const emit = defineEmits<{ 'update:page': [page: number] }>();

const page = useControllable(
  () => props.page,
  props.defaultPage,
  (v) => emit('update:page', v),
);

function onPage(next: number) {
  if (next === page.value) return;
  playSound('confirm');
  page.value = next;
}
</script>

<template>
  <PaginationRoot
    :page="page"
    :total="pageCount"
    :items-per-page="1"
    :sibling-count="siblingCount"
    show-edges
    :aria-label="ariaLabel"
    class="mako-window mako-window--compact"
    @update:page="onPage"
  >
    <PaginationList v-slot="{ items }" class="mako-pagination-list">
      <PaginationPrev class="mako-pagination-btn mako-pagination-btn--step">
        <ArrowLeft />
        <span>Prev</span>
      </PaginationPrev>
      <template v-for="(item, index) in items" :key="index">
        <PaginationListItem
          v-if="item.type === 'page'"
          :value="item.value"
          :data-current="dataAttr(item.value === page)"
          class="mako-pagination-btn"
        >
          {{ item.value }}
        </PaginationListItem>
        <PaginationEllipsis v-else :index="index" class="mako-pagination-ellipsis">...</PaginationEllipsis>
      </template>
      <PaginationNext class="mako-pagination-btn mako-pagination-btn--step">
        <span>Next</span>
        <ArrowRight />
      </PaginationNext>
    </PaginationList>
  </PaginationRoot>
</template>
