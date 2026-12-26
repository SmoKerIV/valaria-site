<script setup lang="ts">
import { useSiteSeo } from '~/composables/useSiteSeo'
import { CONTACT } from '~/data/site'

useSiteSeo({
  title: 'Privacy | Valaria',
  description: 'What the Valaria website, downloads, scoreboard and game record about you, why, and how to have it deleted.',
  crumb: 'Privacy',
  card: { heading: 'Privacy', scene: 'camp' },
  cardAlt: 'Privacy. The party’s camp at the crypt mouth.',
})
</script>

<template>
  <section class="page">
    <div class="wrap prose-page">
      <h1>Privacy</h1>
      <p>Last changed 26 December 2026.</p>
      <p>
        Valaria is made by an independent developer. There are no ads, no accounts and no cookies, and nothing is sold.
        This page lists what is recorded and why.
      </p>

      <h2>Visiting the website</h2>
      <p>
        We count visits with Umami, which runs on our own server. It records the pages you open, the site you came from,
        your browser, system, device type, screen size and language, and your rough location, worked out from your IP
        address. It does not store the IP address for page visits.
      </p>

      <h2>Downloading the game</h2>
      <p>
        When you use a download link on this site, we record your IP address, the file, the time, your browser and device,
        and your rough location. This is stored with the visit it belongs to. We use it to see who the game reaches.
        GitHub then sends you the file and handles your request under its own
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">privacy statement</a>.
      </p>

      <h2>The scoreboard</h2>
      <p>
        The game asks for a name before you play, and sends nothing to the scoreboard until you give one. After that, it
        sends every run you start while online:
      </p>
      <ul>
        <li>the name you chose</li>
        <li>a random ID made on your computer</li>
        <li>the game version, your party and the moves you made in each run</li>
      </ul>
      <p>
        Your name and results are public, in the game and on this site, so don’t use a name you want to keep private.
        The moves are used to check the run.
      </p>

      <h2>Update checks</h2>
      <p>
        When the game starts, it asks GitHub whether there is a new version. GitHub sees your IP address when it does.
        You can turn the check off in Settings.
      </p>

      <h2>How long it is kept</h2>
      <ul>
        <li><b>Server logs:</b> about two weeks. Like most servers, ours logs the IP address of every request, to fix problems and stop abuse.</li>
        <li><b>The moves of a run:</b> about a month.</li>
        <li><b>Names and results on the scoreboard:</b> until you ask us to remove them. Backups last about two more weeks.</li>
        <li><b>Visit and download records:</b> no fixed end date. We delete yours when you ask.</li>
      </ul>

      <h2>Who else handles it</h2>
      <p>
        Traffic to this site passes through Cloudflare, and our server is rented from a hosting company. We don’t give the
        records to anyone else, unless the law requires it.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete what we have about you, or object to us keeping it. Write to us through
        <a :href="CONTACT.url" rel="noopener">{{ CONTACT.label }}</a> with your scoreboard name, or roughly when you
        downloaded the game and from where, so we can find it. We keep these records because we have a legitimate interest
        in knowing who the game reaches and in keeping the server and scoreboard working. If you think we handled your
        data wrongly, you can also complain to your local data protection authority.
      </p>
      <p>If this page changes, the date at the top changes too.</p>
    </div>
  </section>
</template>
