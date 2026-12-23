<script setup lang="ts">
// A strip of four idle frames, stepped along inside a window one frame wide. The parent sets --size.
const { src, alt, frame = 32, lazy = false } = defineProps<{
  src: string
  alt: string
  frame?: number
  lazy?: boolean
}>()
</script>

<template>
  <span class="sprite">
    <img class="pixels" :src="src" :alt="alt" :width="frame * 4" :height="frame" :loading="lazy ? 'lazy' : undefined">
  </span>
</template>

<style scoped>
.sprite {
  display: block;
  overflow: hidden;
  width: calc(var(--size) * 1px);
  height: calc(var(--size) * 1px);
}
img {
  width: 400%;
  height: 100%;
  animation: idle 1.2s steps(4) infinite;
  animation-delay: var(--idle-delay, 0s);
}
@keyframes idle {
  to {
    transform: translateX(-100%);
  }
}
</style>
