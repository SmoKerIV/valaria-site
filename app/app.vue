<script setup lang="ts">
import { useHead, useNuxtApp } from '#imports'
import fellEnglish from '~/assets/fonts/im-fell-english-latin.woff2?url'
import { useScrollSmoother } from '~/composables/useScrollSmoother'

useHead({
  link: [
    {
      rel: 'preload',
      as: 'font',
      type: 'font/woff2',
      href: fellEnglish,
      crossorigin: 'anonymous',
    },
  ],
})

// Every new page starts at the top. The first one keeps whatever position the browser restored.
const nuxtApp = useNuxtApp()
const { toTop } = useScrollSmoother()
if (import.meta.client) {
  nuxtApp.hooks.hookOnce('page:finish', () => {
    nuxtApp.hook('page:finish', toTop)
  })
}
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
