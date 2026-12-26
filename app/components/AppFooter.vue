<script setup lang="ts">
import FooterCampfire from '~/components/FooterCampfire.vue'
import { FOOTER_NAV } from '~/data/site'
</script>

<template>
  <footer class="relative overflow-clip text-center text-parch-300">
    <FooterCampfire />
    <p class="relative pt-4 leading-none">
      Valaria
    </p>
    <nav aria-label="Legal" class="relative flex justify-center gap-2 pt-2 pb-5">
      <NuxtLink
        v-for="link in FOOTER_NAV" :key="link.to" :to="link.to"
        class="flex min-h-11 items-center px-3 text-lg leading-none hover:text-torch-200 aria-[current=page]:text-torch-400"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>
  </footer>
</template>
