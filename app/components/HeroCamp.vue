<script setup lang="ts">
import { useHead } from '#imports'
import camp from '~/assets/img/camp.webp'

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      type: 'image/webp',
      href: camp,
      fetchpriority: 'high',
    },
  ],
})
</script>

<template>
  <section class="hero">
    <div class="camp">
      <img
        class="pixels" :src="camp" width="960" height="540" fetchpriority="high"
        alt="The camp at the crypt mouth. The party of four stands around a fire, in front of the winch and the shaft."
      >
    </div>
    <div class="wrap relative">
      <h1>Four go down.<br>Bring four back.</h1>
      <p>Valaria is a hard, turn-based dungeon roguelite. You command the whole party, one square at a time.</p>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3.5">
        <NuxtLink to="/download" class="key key-large key-torch">
          Download Valaria
        </NuxtLink>
        <span class="text-parch-300">Free and in development, for Windows, Mac and Linux</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  --px: 2; /* screen pixels per picture pixel, always whole */
  position: relative;
  overflow: clip;
  display: flex;
  align-items: end;
  min-height: min(100svh - var(--bar), 1000px);
  padding-bottom: clamp(32px, 6svh, 64px);
}
.camp {
  position: absolute;
  left: 60%;
  top: max(50svh - 44px, 380px);
}
/* The fire sits at 480, 285 in the picture. */
.camp img {
  position: absolute;
  left: calc(-480px * var(--px));
  top: calc(-285px * var(--px));
  width: calc(960px * var(--px));
  height: calc(540px * var(--px));
  mask-image: linear-gradient(#000 63%, transparent 72%);
}
h1 {
  font-size: min(6vw, 9.2svh, 7.5rem);
}
p {
  margin: 16px 0 24px;
  max-width: 25em;
  font-size: 1.4375rem;
  color: var(--color-parch-100);
}

/* Large desktops: three screen pixels per picture pixel. */
@media (width >= 1800px) and (height >= 1000px) {
  .hero {
    --px: 3;
    min-height: calc(100svh - var(--bar));
    padding-bottom: 40px;
  }
  h1 {
    font-size: min(8.1svh, 7rem);
  }
  .camp {
    left: 63%;
    top: max(52.3svh, 560px);
  }
}
/* Short laptops: the chandler would stand behind the headline, so the left end stays dark. */
@media (width > 820px) and (height <= 820px) {
  h1 {
    font-size: min(5vw, 8.4svh);
  }
  .camp {
    left: 66%;
  }
  .camp img {
    mask:
      linear-gradient(#000 63%, transparent 72%) intersect,
      linear-gradient(90deg, transparent 28.2%, #000 29%);
  }
}
@media (width < 1280px) {
  .hero {
    --px: 1;
    min-height: min(100svh - var(--bar), 680px);
  }
  .camp {
    left: 72%;
    top: 280px;
  }
}
@media (width <= 820px) {
  .hero {
    min-height: 0;
    padding: 320px 0 24px;
  }
  .camp {
    left: 50%;
    top: 214px;
  }
  h1 {
    font-size: clamp(2.5rem, 12.4vw, 5rem);
  }
  p {
    margin: 14px 0 20px;
    font-size: 1.3125rem;
  }
}
</style>
