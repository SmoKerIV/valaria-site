<script setup lang="ts">
import { useSchemaOrg } from '#schema-org/app'
import camp from '~/assets/img/camp.webp'
import room from '~/assets/img/turn_0.webp'
import HeroCamp from '~/components/HeroCamp.vue'
import PartyFour from '~/components/PartyFour.vue'
import TurningRoom from '~/components/TurningRoom.vue'
import WardenSection from '~/components/WardenSection.vue'
import { useSiteSeo } from '~/composables/useSiteSeo'
import { gameSchema } from '~/data/schema'

useSiteSeo({
  title: 'Valaria: a free, turn-based dungeon roguelite for PC',
  description: 'A hard, turn-based dungeon crawler in pixel art. Take a party of four down three floors to the Crypt Warden. Free for Windows, Mac and Linux.',
  card: { heading: 'Four go down. Bring four back.', scene: 'camp' },
  image: camp,
  cardAlt: 'Valaria. The party of four around a campfire at the crypt mouth.',
})
useSchemaOrg([
  gameSchema([camp, room]),
])
</script>

<template>
  <div>
    <HeroCamp />
    <PartyFour />
    <TurningRoom />
    <WardenSection>
      <h2>The Crypt Warden</h2>
      <p>The Warden’s room is the last one. It keeps its door, and so far, its floor.</p>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3.5">
        <NuxtLink to="/download" class="key key-large key-torch">
          Download Valaria
        </NuxtLink>
        <NuxtLink to="/enemies" class="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:text-torch-200">
          See all the enemies
        </NuxtLink>
      </div>
    </WardenSection>
  </div>
</template>
