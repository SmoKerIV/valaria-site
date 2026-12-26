<script setup lang="ts">
import { useSchemaOrg } from '#schema-org/app'
import camp from '~/assets/img/camp.webp'
import PixelSprite from '~/components/PixelSprite.vue'
import { useSiteSeo } from '~/composables/useSiteSeo'
import { DOWNLOADS, LINUX_PACKAGES, MAIN_DOWNLOADS, RELEASE_PAGE } from '~/data/downloads'
import { PARTY } from '~/data/party'
import { gameSchema } from '~/data/schema'

useSiteSeo({
  title: 'Download Valaria for Windows, Mac and Linux',
  description: 'Download Valaria free for 64-bit Windows, Mac and Linux, with .deb, .rpm, Arch and AppImage packages. The game is in development.',
  crumb: 'Download',
  card: { heading: 'Download Valaria', scene: 'party' },
  cardAlt: 'Download Valaria. The Warrior, the Cleric, the Rogue and the Mage in front of a crypt wall.',
})
useSchemaOrg([
  gameSchema([camp]),
])
</script>

<template>
  <section class="page">
    <div class="wrap layout">
      <div>
        <h1>Download Valaria</h1>
        <p class="mt-3">
          In development, for 64-bit Windows, Mac and Linux.
        </p>
        <div class="mt-7 flex flex-wrap gap-3">
          <a
            v-for="download in MAIN_DOWNLOADS" :key="download.label" :href="download.url" rel="noopener"
            class="key key-large key-torch platform"
          >{{ download.label }}</a>
        </div>

        <h2>Linux packages</h2>
        <p>The Linux button works on most systems. These add Valaria to your app menu.</p>
        <ul>
          <li v-for="group in LINUX_PACKAGES" :key="group.systems">
            <b>{{ group.systems }}:</b>
            <template v-for="(file, index) in group.files" :key="file.url">
              {{ index ? ' or ' : ' ' }}<a :href="file.url" rel="noopener">{{ file.label }}</a>
            </template>
          </li>
        </ul>
        <p>
          Or run it without installing: <a :href="DOWNLOADS.appImage" rel="noopener">AppImage</a> or
          <a :href="DOWNLOADS.linuxArm" rel="noopener">zip for ARM</a>. The
          <a :href="RELEASE_PAGE" rel="noopener">release page</a> has the install commands.
        </p>

        <h2>If your computer blocks it</h2>
        <p>The game isn’t signed yet, so Windows and Mac may stop it the first time you open it.</p>
        <ul>
          <li><b>Windows:</b> choose More info, then Run anyway.</li>
          <li><b>Mac:</b> try to open it once, then go to System Settings, Privacy &amp; Security, and choose Open Anyway.</li>
        </ul>
        <p class="record">
          We record downloads, including your IP address and device, to see who the game reaches. More under
          <NuxtLink to="/privacy">Privacy</NuxtLink>.
        </p>
      </div>
      <div class="band" aria-hidden="true">
        <PixelSprite v-for="hero in PARTY" :key="hero.name" class="relative" :src="hero.sprite" alt="" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  --size: 160;
  overflow: clip;
}
.layout {
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  min-height: min(56svh, 560px);
}
.platform {
  min-width: 170px;
}
h2 {
  margin-top: 36px;
  font-size: 1.75rem;
}
h2 ~ p,
ul {
  margin-top: 10px;
  max-width: 30em;
}
li + li {
  margin-top: 10px;
}
.record {
  margin-top: 36px;
  color: var(--color-parch-300);
}
b {
  font-weight: 400;
  color: var(--color-parch-100);
}
li a,
p a {
  margin-inline: -4px;
  padding: 9px 4px; /* a taller target, without moving the lines */
  color: var(--color-parch-100);
  text-decoration: underline 1px;
  text-underline-offset: 0.2em;
}
li a:hover,
p a:hover {
  color: var(--color-torch-200);
}
.band {
  position: relative;
  display: flex;
}
.band::before {
  content: "";
  position: absolute;
  inset: -200px -120px 12px;
  image-rendering: pixelated;
  background: linear-gradient(#f0c987, #f0c987), url("~/assets/scene/wall_cellars.png") 50% 100% / 960px 360px;
  background-blend-mode: multiply;
  mask-image: radial-gradient(50% 74% at 50% 78%, rgb(0 0 0 / 0.85), rgb(0 0 0 / 0.3) 55%, transparent);
}

@media (width < 1280px) {
  .page {
    --size: 96;
  }
}
@media (width <= 820px) {
  .page {
    --size: 80;
  }
  .layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    min-height: 0;
  }
  .platform {
    flex: 1;
    min-width: 0;
    padding-inline: 8px;
    font-size: min(1.5rem, 5.8vw);
  }
  .band {
    justify-content: center;
  }
  .band::before {
    inset: -40px -20px 8px;
  }
}
</style>
