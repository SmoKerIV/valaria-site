<script setup lang="ts">
import PixelSprite from '~/components/PixelSprite.vue'
import { CRYPT_WARDEN } from '~/data/enemies'
</script>

<template>
  <section class="warden">
    <div class="wrap relative">
      <div>
        <slot />
      </div>
      <PixelSprite class="figure" :src="CRYPT_WARDEN.sprite" :alt="CRYPT_WARDEN.alt" :frame="64" lazy />
    </div>
  </section>
</template>

<style scoped>
.warden {
  --size: 576;
  position: relative;
  overflow: clip;
  padding: 64px 0;
}
.warden::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(560px 50% at 70% 50%, rgb(168 116 58 / 0.3), transparent);
}
.wrap {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 40px;
}
.warden :slotted(p) {
  margin: 16px 0 28px;
  max-width: 21em;
  font-size: 1.4375rem;
}

@media (width > 820px) and (height <= 820px) {
  .warden {
    --size: 512;
    padding: 40px 0;
  }
}
@media (width < 1280px) {
  .warden {
    --size: 448;
  }
}
@media (width <= 820px) {
  .warden {
    --size: 320;
    padding: 32px 0;
  }
  .warden::before {
    background: radial-gradient(220px 190px at 50% 190px, rgb(168 116 58 / 0.24), transparent);
  }
  .wrap {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .figure {
    order: -1;
    justify-self: center;
  }
  .warden :slotted(p) {
    margin: 12px 0 20px;
    font-size: 1.3125rem;
  }
}
</style>
