<template>
  <main>
    <h1>Jacob's Whisky Menu</h1>
    <h2>Saturday, December 12, 2026</h2>
    <p>
      If a whisky has the <MixIcon /> icon, then I recommend mixing it into a cocktail.
      Otherwise, I recommend enjoying it by itself, whether that's <strong>on the rocks</strong>
      (with ice) or <strong>neat</strong> (without ice)!
    </p>
    <p>
      This menu is a curated selection for this evening. If a bottle is sealed, then it's
      here because it's meant to be opened and enjoyed; please don't hesitate to do so!
    </p>
    <p>
      If you're curious to see the <strong>full collection</strong>, you can
      <a href="https://onlydrams.app/collections/theftprevention" target="_blank">check it out here!</a>
    </p>
    <WhiskyMenu
      v-for="category of categories"
      :key="category.title"
      v-bind="category"
    />
  </main>
</template>

<script setup lang="ts">
import MixIcon from './components/MixIcon.vue';
import WhiskyMenu from './components/WhiskyMenu.vue';
import type { Whisky } from './types/whisky';

import blendedScotch from './data/blendedScotch';
import bourbon from './data/bourbon';
import japanese from './data/japanese';
import rye from './data/rye';
import singleMaltScotch from './data/singleMaltScotch';

const categories: {
  title: string;
  whiskies: readonly Whisky[];
  id: string;
}[] = [
  {
    title: 'Bourbon',
    whiskies: bourbon,
    id: 'bourbon',
  },
  {
    title: 'Single Malt Scotch',
    whiskies: singleMaltScotch,
    id: 'single-malt-scotch',
  },
  {
    title: 'Rye Whisky',
    whiskies: rye,
    id: 'rye',
  },
  {
    title: 'Japanese Whisky',
    whiskies: japanese,
    id: 'japanese',
  },
  {
    title: 'Blended Scotch',
    whiskies: blendedScotch,
    id: 'blended-scotch',
  },
];
</script>
