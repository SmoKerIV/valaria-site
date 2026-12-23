<script setup lang="ts">
import PixelSprite from '~/components/PixelSprite.vue'
import { PARTY } from '~/data/party'
</script>

<template>
  <section class="party">
    <div class="wrap relative z-1">
      <h2>The same four, every time</h2>
      <ul>
        <li v-for="hero in PARTY" :key="hero.name">
          <PixelSprite :src="hero.sprite" :alt="hero.alt" lazy />
          <h3>{{ hero.name }}</h3>
          <p>{{ hero.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.party {
  --size: 256;
  position: relative;
  overflow: clip;
  padding: 88px 0 72px;
}
.party::before,
.party::after {
  content: "";
  position: absolute;
  image-rendering: pixelated;
  background-blend-mode: multiply;
}
/* The wall behind them, and the floor they stand on. */
.party::before {
  inset: 0 0 236px;
  background: linear-gradient(#f0c987, #f0c987), url("~/assets/scene/wall_cellars.png") 50% 100% / 1536px 576px;
  mask-image: radial-gradient(62% 74% at 50% 78%, rgb(0 0 0 / 0.85), rgb(0 0 0 / 0.3) 55%, transparent);
}
.party::after {
  inset: auto 0 140px;
  height: 96px;
  background: linear-gradient(#d9a35a, #d9a35a), url("~/assets/scene/floor_cellars.png") 50% 0 / 1536px 288px;
  mask-image: radial-gradient(60% 96px at 50% 0, rgb(0 0 0 / 0.9), transparent);
}
ul {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-top: 40px;
}
li:nth-child(3n + 2) {
  --idle-delay: -0.4s;
}
li:nth-child(3n) {
  --idle-delay: -0.8s;
}
h3 {
  margin-top: 20px;
  font-size: 2rem;
}
li p {
  height: 2.6em;
  margin-top: 6px;
  max-width: 12.5em;
  line-height: 1.3;
}

@media (width < 1280px) {
  .party {
    --size: 160;
  }
  .party::before {
    background-size: auto, 960px 360px;
  }
  .party::after {
    background-size: auto, 960px 180px;
  }
}
@media (width <= 820px) {
  .party {
    padding: 56px 0 40px;
  }
  .party::before {
    bottom: 0;
    opacity: 0.55;
  }
  .party::after {
    display: none;
  }
  ul {
    grid-template-columns: 1fr 1fr;
    gap: 28px 0;
    margin-top: 24px;
  }
  h3 {
    margin-top: 10px;
    font-size: 1.75rem;
  }
  li p {
    height: auto;
    padding-right: 10px;
  }
}
</style>
