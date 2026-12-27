<script setup lang="ts">
import PixelSprite from '~/components/PixelSprite.vue'
import WardenSection from '~/components/WardenSection.vue'
import { useSiteSeo } from '~/composables/useSiteSeo'
import { CRYPT_WARDEN, ENEMIES } from '~/data/enemies'

useSiteSeo({
  title: 'Enemies of Valaria and how to fight them',
  description: 'All thirteen kinds of enemy in Valaria, from the Rat to the Crypt Warden, each with a tip from the game on how to fight it.',
  crumb: 'Enemies',
  card: { heading: 'The enemies', scene: 'enemies' },
  cardAlt: 'Six of the enemies of Valaria in a row on the crypt floor.',
})

// The first two rows are on screen when the page opens.
const EAGER = 8
</script>

<template>
  <div>
    <section class="page">
      <div class="wrap">
        <h1>Enemies of Valaria</h1>
        <p class="mt-3">
          Thirteen kinds, and how the game tells you to fight them.
        </p>
        <ul>
          <li v-for="(enemy, index) in ENEMIES" :key="enemy.name">
            <PixelSprite class="figure" :src="enemy.sprite" :alt="enemy.alt" :lazy="index >= EAGER" />
            <h2>{{ enemy.name }}</h2>
            <p>{{ enemy.tip }}</p>
          </li>
        </ul>
      </div>
    </section>
    <WardenSection>
      <h2>{{ CRYPT_WARDEN.name }}</h2>
      <p>{{ CRYPT_WARDEN.tip }}</p>
    </WardenSection>
  </div>
</template>

<style scoped>
ul {
  --size: 192;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 48px 40px;
  margin-top: 16px;
}
li:nth-child(3n + 2) {
  --idle-delay: -0.4s;
}
li:nth-child(3n) {
  --idle-delay: -0.8s;
}
li h2 {
  margin-top: 14px;
  font-size: 1.75rem;
}
li p {
  margin-top: 6px;
  max-width: 15em;
  line-height: 1.35;
}

@media (width < 1280px) {
  ul {
    --size: 160;
  }
}
@media (width <= 820px) {
  ul {
    --size: 96;
    grid-template-columns: 1fr;
    gap: 24px;
    margin-top: 24px;
  }
  li {
    display: grid;
    grid-template-columns: 96px 1fr;
    column-gap: 18px;
  }
  .figure {
    grid-row: 1 / 3;
    align-self: center;
  }
  li h2 {
    margin: 0;
    align-self: end;
    font-size: 1.5rem;
  }
  li p {
    margin-top: 2px;
  }
}
</style>
