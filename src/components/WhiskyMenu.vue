<template>
  <section v-if="whiskies.length" class="whisky-menu" :id="id">
    <h2 class="whisky-menu-title">{{ title }}</h2>
    <table class="whisky-menu-table" cellspacing="0">
      <thead>
        <tr>
          <th class="whisky-mix" aria-label="Recommended for mixing"></th>
          <th class="whisky-description">
            <div class="whisky-menu-header whisky-menu-header-sortable" @click="sortBy('name')">
              <div class="whisky-menu-header-text">
                <div class="whisky-name">Name</div>
                <div v-if="showRegion" class="whisky-region">Region</div>
              </div>
              <span :class="['whisky-menu-sort', { 'whisky-menu-sort-active': sort === 'name' }]">
                {{ ascending ? '\u25BC' : '\u25B2' }}
              </span>
            </div>
          </th>
          <th :class="['whisky-age', { 'whisky-sorted-column': sort === 'age' }]">
            <div class="whisky-menu-header whisky-menu-header-sortable" @click="sortBy('age')">
              <div class="whisky-menu-header-text">
                Age
              </div>
              <span :class="['whisky-menu-sort', { 'whisky-menu-sort-active': sort === 'age' }]">
                {{ ascending ? '\u25BC' : '\u25B2' }}
              </span>
            </div>
          </th>
          <th class="whisky-abv">
            <div class="whisky-menu-header whisky-menu-header-sortable" @click="sortBy('proof')">
              <div class="whisky-menu-header-text">
                ABV
              </div>
            </div>
          </th>
          <th :class="['whisky-proof', { 'whisky-sorted-column': sort === 'proof' }]">
            <div class="whisky-menu-header whisky-menu-header-sortable" @click="sortBy('proof')">
              <div class="whisky-menu-header-text">
                Proof
              </div>
              <span :class="['whisky-menu-sort', { 'whisky-menu-sort-active': sort === 'proof' }]">
                {{ ascending ? '\u25BC' : '\u25B2' }}
              </span>
            </div>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="{ age, mix, name, proof, region } of sortedWhiskies"
          :key="name"
          class="whisky"
        >
          <td class="whisky-mix">
            <MixIcon v-if="mix" />
          </td>
          <td :class="['whisky-description', { 'whisky-sorted-column': sort === 'name' }]">
            <div class="whisky-name">{{ name }}</div>
            <div v-if="showRegion && region" class="whisky-region">{{ region }}</div>
          </td>
          <td :class="['whisky-age', { 'whisky-sorted-column': sort === 'age' }]">
            <div class="whisky-numeric-property" v-if="age != null">
              {{ `${age} year${age === 1 ? '' : 's'}` }}
            </div>
          </td>
          <td :class="['whisky-abv', { 'whisky-sorted-column': sort === 'proof' }]">
            <div class="whisky-numeric-property">
              {{ proof / 2 }}%
            </div>
          </td>
          <td :class="['whisky-proof', { 'whisky-sorted-column': sort === 'proof' }]">
            <div class="whisky-numeric-property">
              {{ proof }}
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup lang="ts">
import type { Whisky } from '../types/whisky';
import { computed, ref } from 'vue';
import MixIcon from './MixIcon.vue';

const props = defineProps<{
  id: string;
  title: string;
  whiskies: readonly Whisky[];
}>();

type Sort = 'age' | 'name' | 'proof';

const ascending = ref(true);
const sort = ref<Sort>('name');

const showRegion = computed(() => props.whiskies.some(w => !!w.region));
const sortedWhiskies = computed(() => {
  const whiskies = props.whiskies.slice();
  const key = sort.value;
  switch (key) {
    case 'age':
    case 'proof':
      return whiskies.sort(
        ascending.value
          ? ((a, b) => (a[key] ?? 0) - (b[key] ?? 0))
          : ((a, b) => (b[key] ?? 0) - (a[key] ?? 0))
      )
  }
  const collator = new Intl.Collator('en-US', { caseFirst: 'false', ignorePunctuation: true, usage: 'sort' });
  return whiskies.sort(
    ascending.value
      ? (a, b) => collator.compare(a.name, b.name)
      : (a, b) => collator.compare(b.name, a.name)
  );
});

function sortBy(key: Sort) {
  switch (key) {
    case 'age':
    case 'proof':
      break;
    default:
      key = 'name';
      break;
  }
  if (key === sort.value) {
    ascending.value = !ascending.value;
  } else {
    sort.value = key;
    ascending.value = key === 'name';
  }
}
</script>
