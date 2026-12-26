<script setup lang="ts">
import { useSiteSeo } from '~/composables/useSiteSeo'
import { LICENCES } from '~/data/downloads'

useSiteSeo({
  title: 'Credits and licences | Valaria',
  description: 'The engine and fonts Valaria and its website are made with, and their licences.',
  crumb: 'Credits',
  card: { heading: 'Credits', scene: 'party' },
  cardAlt: 'Credits. The Warrior, the Cleric, the Rogue and the Mage in front of a crypt wall.',
})

const OFL = 'https://openfontlicense.org'
</script>

<template>
  <section class="page">
    <div class="wrap prose-page">
      <h1>Credits</h1>
      <p>Valaria is made with other people’s free work. Thank you to all of them.</p>

      <h2>Engine</h2>
      <p>
        <a href="https://godotengine.org" rel="noopener">Godot Engine</a>, by Juan Linietsky, Ariel Manzur and the Godot
        Engine contributors, under the <a href="https://godotengine.org/license" rel="noopener">MIT licence</a>.
      </p>

      <h2>Fonts</h2>
      <ul>
        <li><b>IM Fell English,</b> by Igino Marini</li>
        <li><b>Fira Sans,</b> by The Mozilla Foundation and Telefonica</li>
        <li><b>Pixelify Sans,</b> by the Pixelify Sans Project Authors</li>
        <li><b>Noto Serif,</b> by the Noto Project Authors, for the numbers on this site</li>
      </ul>
      <p>All four are under the <a :href="OFL" rel="noopener">SIL Open Font License 1.1</a>.</p>

      <h2>Full texts</h2>
      <p>The full licences for the game’s engine and fonts come with each release, in <a :href="LICENCES" rel="noopener">LICENSES.txt</a>.</p>
    </div>
  </section>
</template>
