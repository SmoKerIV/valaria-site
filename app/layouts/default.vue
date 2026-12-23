<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { onNuxtReady } from '#imports'
import AppFooter from '~/components/AppFooter.vue'
import AppHeader from '~/components/AppHeader.vue'
import { useScrollSmoother } from '~/composables/useScrollSmoother'

const { create, kill, toTop } = useScrollSmoother()
onMounted(() => onNuxtReady(create))
onBeforeUnmount(kill)

function skipToContent() {
  toTop()
  document.querySelector<HTMLElement>('#main')?.focus({ preventScroll: true })
}
</script>

<template>
  <div>
    <a
      href="#main"
      class="fixed left-4 -top-20 z-20 bg-torch-400 px-4.5 py-3 leading-none text-ink-0 focus:top-3"
      @click.prevent="skipToContent"
    >Skip to content</a>
    <!-- Outside the smooth wrapper: fixed elements inside it would ride along with the page. -->
    <AppHeader />
    <div id="smooth-wrapper">
      <div id="smooth-content" class="flex min-h-svh flex-col pt-(--bar)">
        <main id="main" tabindex="-1" class="flex-1 outline-none">
          <slot />
        </main>
        <AppFooter />
      </div>
    </div>
  </div>
</template>
