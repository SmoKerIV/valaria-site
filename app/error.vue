<script setup lang="ts">
import type { NuxtError } from '#app'
import { useHead } from '#imports'
import NotFound from '~/components/NotFound.vue'

const { error } = defineProps<{ error: NuxtError }>()
const missing = error.statusCode === 404
useHead({
  title: missing ? 'Page not found | Valaria' : 'Something went wrong | Valaria',
})
</script>

<template>
  <NuxtLayout name="default">
    <NotFound v-if="missing" />
    <NotFound v-else title="Something went wrong" text="Reload the page, or start again from the main page." />
  </NuxtLayout>
</template>
