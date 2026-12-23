<script setup lang="ts">
// The pictures are the game's own art, already scaled up by whole numbers.
import camp from '~/assets/og/camp.png?inline'
import enemies from '~/assets/og/enemies.png?inline'
import party from '~/assets/og/party.png?inline'
import warden from '~/assets/og/warden.png?inline'

const { heading, scene } = defineProps<{
  heading: string
  scene: 'camp' | 'enemies' | 'warden' | 'party'
}>()

const SCENES = { camp, enemies, party, warden }
</script>

<template>
  <div class="relative flex h-full w-full" style="background-color: #0a0a0a; font-family: 'Valaria Card'">
    <img :src="SCENES[scene]" width="1200" height="630" class="absolute top-0 left-0">
    <div class="absolute flex flex-col" style="left: 64px; bottom: 56px">
      <div style="color: #d9a35a; font-size: 44px; line-height: 1">
        Valaria
      </div>
      <div style="color: #e6dfcf; font-size: 84px; line-height: 1.05; margin-top: 14px">
        {{ heading }}
      </div>
    </div>
  </div>
</template>
