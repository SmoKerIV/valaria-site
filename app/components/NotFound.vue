<script setup lang="ts">
import PixelSprite from '~/components/PixelSprite.vue'
import { ENEMIES } from '~/data/enemies'

const { title = 'This page doesn’t exist', text = 'The link may be old, or the address has a typo.' } = defineProps<{
  title?: string
  text?: string
}>()
const rat = ENEMIES[0]!
</script>

<template>
  <section class="page">
    <div class="wrap">
      <PixelSprite class="rat" :src="rat.sprite" :alt="rat.alt" />
      <h1 class="mt-4">
        {{ title }}
      </h1>
      <p class="mt-3 mb-7">
        {{ text }}
      </p>
      <!-- A plain link: it also has to work when the app itself failed. -->
      <NuxtLink to="/" external class="key key-large key-torch">
        Back to the main page
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.rat {
  --size: 192;
}
</style>
