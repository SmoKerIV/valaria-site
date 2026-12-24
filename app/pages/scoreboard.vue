<script setup lang="ts">
import ScoreTable from '~/components/ScoreTable.vue'
import { useSiteSeo } from '~/composables/useSiteSeo'

useSiteSeo({
  title: 'Valaria scoreboard: every player’s best run',
  description: 'Each player’s best run in Valaria, best first: who beat the Crypt Warden, at what heat, and how far the others got.',
  crumb: 'Scoreboard',
  card: { heading: 'Scoreboard', scene: 'warden' },
  cardAlt: 'The Valaria scoreboard, with the Crypt Warden holding a great axe.',
})
</script>

<template>
  <section class="page">
    <div class="wrap">
      <h1>Scoreboard</h1>
      <p class="mt-3 mb-6">
        Each player’s best run. To join, turn on Share my runs under Board on the title screen, then start a run while online. The server checks every run before it counts.
      </p>
      <ScoreTable />
    </div>
  </section>
</template>
