<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import fire from '~/assets/img/campfire.png'

// The camp's fire on the crypt floor. The stone around it lights up once, when the footer comes into view.
const scene = useTemplateRef('scene')
const lit = shallowRef(true)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!scene.value || matchMedia('(prefers-reduced-motion: reduce)').matches)
    return
  observer = new IntersectionObserver(([entry]) => {
    lit.value = !!entry?.isIntersecting
    if (lit.value)
      observer?.disconnect()
  }, { threshold: 0.6 })
  observer.observe(scene.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="scene" class="scene" :class="{ lit }" aria-hidden="true">
    <img class="pixels" :src="fire" width="118" height="132" loading="lazy" alt="">
  </div>
</template>

<style scoped>
.scene {
  position: relative;
  height: 240px;
}
.scene::before,
.scene::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  image-rendering: pixelated;
  background-blend-mode: multiply;
  opacity: 0;
  transition: opacity 900ms ease-out;
}
.scene.lit::before,
.scene.lit::after {
  opacity: 1;
}
.scene::before {
  top: 0;
  bottom: 56px;
  background: linear-gradient(#f0c987, #f0c987), url("~/assets/scene/wall_cellars.png") 50% 100% / 576px 216px;
  mask-image: radial-gradient(300px 150px at 50% 100%, rgb(0 0 0 / 0.75), rgb(0 0 0 / 0.25) 55%, transparent);
}
.scene::after {
  bottom: 0;
  height: 56px;
  background: linear-gradient(#e6b770, #e6b770), url("~/assets/scene/floor_cellars.png") 50% 0 / 576px 108px;
  mask-image: radial-gradient(340px 56px at 50% 0, rgb(0 0 0 / 0.95), transparent);
}
img {
  position: absolute;
  z-index: 1;
  left: calc(50% - 59px);
  bottom: 32px;
  filter: drop-shadow(0 0 24px rgb(217 163 90 / 0.35));
}
</style>
