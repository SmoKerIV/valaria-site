<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useRouter } from '#imports'
import { NAV } from '~/data/site'

// On phones the links are a native popover: Escape, a tap outside and focus all work without script.
const nav = useTemplateRef('nav')
useRouter().afterEach(() => {
  if (nav.value?.matches(':popover-open'))
    nav.value.hidePopover()
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-10 border-b border-ink-3 bg-ink-0">
    <div class="wrap flex h-[calc(var(--bar)-1px)] items-center">
      <NuxtLink to="/" class="mr-auto flex min-h-11 items-center text-[1.75rem] leading-none text-parch-100 hover:text-torch-200 md:text-[2rem]">
        Valaria
      </NuxtLink>
      <button type="button" class="menu" popovertarget="nav">
        Menu
      </button>
      <nav id="nav" ref="nav" popover aria-label="Main">
        <NuxtLink v-for="link in NAV" :key="link.to" :to="link.to">
          {{ link.label }}
        </NuxtLink>
      </nav>
      <NuxtLink to="/download" class="key key-torch">
        Download
      </NuxtLink>
    </div>
  </header>
</template>

<style scoped>
nav {
  position: static;
  display: flex;
  width: auto;
  height: auto;
  margin: 0 20px 0 0;
  padding: 0;
  border: 0;
  overflow: visible;
  background: none;
  color: inherit;
}
nav a {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0 16px 3px;
  color: var(--color-parch-200);
}
nav a:hover {
  color: var(--color-torch-200);
}
nav a[aria-current] {
  color: var(--color-torch-400);
  text-decoration: underline 2px;
  text-underline-offset: 0.35em;
}
.menu {
  display: none;
}

@media (width <= 820px) {
  nav {
    position: fixed;
    inset: var(--bar) 0 auto;
    display: none;
    width: 100%;
    margin: 0;
    padding: 8px 0 16px;
    border-bottom: 1px solid var(--color-ink-3);
    background: var(--color-ink-0);
  }
  nav:popover-open {
    display: block;
  }
  nav a {
    min-height: 52px;
    padding-inline: var(--gutter);
    font-size: 1.5rem;
  }
  .menu {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    margin-right: 8px;
    padding: 0 14px 3px;
    color: var(--color-parch-100);
    cursor: pointer;
  }
}
</style>
