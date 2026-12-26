<script setup lang="ts">
import { useSiteSeo } from '~/composables/useSiteSeo'
import { CONTACT } from '~/data/site'

useSiteSeo({
  title: 'Terms of service | Valaria',
  description: 'The rules for playing Valaria, sharing it, and joining its scoreboard.',
  crumb: 'Terms',
  card: { heading: 'Terms of service', scene: 'camp' },
  cardAlt: 'Terms of service. The party’s camp at the crypt mouth.',
})
</script>

<template>
  <section class="page">
    <div class="wrap prose-page">
      <h1>Terms of service</h1>
      <p>Last changed 26 December 2026.</p>
      <p>These cover the game Valaria, this website and the scoreboard. By using them, you agree to these terms.</p>

      <h2>Playing the game</h2>
      <ul>
        <li>You can download and play Valaria for free.</li>
        <li>You can record, stream and post videos of it, and earn money from them.</li>
        <li>You can’t sell the game, offer changed copies of it, or present it as your own.</li>
        <li>To share it, please link to <NuxtLink to="/download">the download page</NuxtLink>, so people get the current version.</li>
      </ul>
      <p>
        Valaria, its art and its text belong to its developer. The engine and fonts have their own licences, listed under
        <NuxtLink to="/credits">Credits</NuxtLink>, and nothing here limits the rights those give you.
      </p>

      <h2>The scoreboard</h2>
      <ul>
        <li>Pick a name that isn’t offensive and doesn’t pretend to be someone else.</li>
        <li>Don’t cheat, send made-up runs, or try to break or overload the server.</li>
        <li>We may hide or remove names and runs, and we may reset the scoreboard or turn it off.</li>
      </ul>

      <h2>An unfinished game</h2>
      <p>
        Valaria is still in development. It can have bugs, change without notice, or lose a save. The game, the website and
        the scoreboard come as they are, without any warranty. As far as the law allows, we aren’t liable for damage or loss
        from using them. Nothing here takes away rights that the law gives you.
      </p>

      <h2>Changes and questions</h2>
      <p>
        If these terms change, the date at the top changes too. What we record about you is on the
        <NuxtLink to="/privacy">Privacy</NuxtLink> page. For anything else, write to us through
        <a :href="CONTACT.url" rel="noopener">{{ CONTACT.label }}</a>.
      </p>
    </div>
  </section>
</template>
