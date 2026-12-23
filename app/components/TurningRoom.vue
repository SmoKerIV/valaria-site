<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, reactive, shallowRef, useTemplateRef } from 'vue'
import side0 from '~/assets/img/turn_0.webp'
import side1 from '~/assets/img/turn_1.webp'
import side2 from '~/assets/img/turn_2.webp'
import side3 from '~/assets/img/turn_3.webp'
import side4 from '~/assets/img/turn_4.webp'
import side5 from '~/assets/img/turn_5.webp'
import side6 from '~/assets/img/turn_6.webp'
import side7 from '~/assets/img/turn_7.webp'

const SIDES = [
  side0,
  side1,
  side2,
  side3,
  side4,
  side5,
  side6,
  side7,
]
const DRAG_STEP = 60
const WITHOUT_SCRIPTS = `<img class="pixels on" src="${side0}" width="960" height="540" alt="The party and their enemies in a torch-lit dungeon room">`

const room = useTemplateRef('room')
const stage = useTemplateRef('stage')
const shown = shallowRef(0)
const announced = shallowRef('')
// Nothing loads until the room is near the screen: loading="lazy" starts far too early on a slow line, and
// takes it from the picture at the top. After that, the two sides next to the one on show are kept ready.
const loaded = reactive(new Set<number>())

const side = (index: number) => (index + SIDES.length) % SIDES.length

function loadAround(index: number) {
  for (const step of [0, -1, 1])
    loaded.add(side(index + step))
}

let facing = 0
async function turn(step: number) {
  const target = facing = side(facing + step)
  loaded.add(target)
  await nextTick()
  await stage.value?.querySelector<HTMLImageElement>(`[data-side="${target}"]`)?.decode().catch(() => {})
  if (target !== facing)
    return // turned again while this side was loading
  loadAround(target)
  shown.value = target
  announced.value = `Side ${target + 1} of ${SIDES.length}`
}

let inView = false
const observers: IntersectionObserver[] = []

function onKeydown(event: KeyboardEvent) {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
  if (!step || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
    return
  if (!inView && !room.value?.contains(document.activeElement))
    return
  event.preventDefault()
  void turn(step)
}

onMounted(() => {
  const near = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting)
      return
    near.disconnect()
    loadAround(0)
  }, { rootMargin: '300px' })
  const visible = new IntersectionObserver(([entry]) => {
    inView = !!entry?.isIntersecting
  }, { threshold: 0.25 })
  near.observe(stage.value!)
  visible.observe(stage.value!)
  observers.push(near, visible)
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  observers.forEach(observer => observer.disconnect())
  window.removeEventListener('keydown', onKeydown)
})

let grabbedAt: number | undefined
function grab(event: PointerEvent) {
  if (event.button)
    return
  grabbedAt = event.clientX
  stage.value?.setPointerCapture(event.pointerId)
}
function drag(event: PointerEvent) {
  if (grabbedAt === undefined || Math.abs(event.clientX - grabbedAt) < DRAG_STEP)
    return
  void turn(event.clientX > grabbedAt
    ? 1
    : -1)
  grabbedAt = event.clientX
}
function release() {
  grabbedAt = undefined
}
</script>

<template>
  <section ref="room" class="room">
    <div
      ref="stage" class="stage" role="group"
      aria-label="A dungeon room. Turn it with the buttons or the left and right arrow keys."
      @pointerdown="grab" @pointermove="drag" @pointerup="release" @pointercancel="release"
    >
      <template v-for="(src, index) in SIDES" :key="src">
        <img
          v-if="loaded.has(index)" class="pixels" :class="{ on: index === shown, flat: index % 2 }"
          :src="src" width="960" height="540" draggable="false" :data-side="index"
          :alt="index === shown ? 'The party and their enemies in a torch-lit dungeon room' : ''"
        >
      </template>
      <!-- As raw HTML: Vue would build the picture, and fetch it, even with scripts on. -->
      <noscript v-html="WITHOUT_SCRIPTS" />
    </div>
    <div class="wrap pointer-events-none relative">
      <h2>See it from every side</h2>
      <p>Turn a room to find the cover and the gaps. Three floors lead down: The Cellars, The Ossuary and The Crypt.</p>
    </div>
    <div class="keys">
      <button type="button" class="key key-stone" @click="turn(-1)">
        Turn left
      </button>
      <button type="button" class="key key-stone" @click="turn(1)">
        Turn right
      </button>
      <p class="sr-only" role="status">
        {{ announced }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.room {
  --px: 2;
  position: relative;
  overflow: clip;
  height: 960px;
}
.stage {
  position: absolute;
  inset: 0;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  mask-image: linear-gradient(#000 80%, transparent 98%);
}
.stage:active {
  cursor: grabbing;
}
.stage :deep(img) {
  position: absolute;
  top: 20px;
  left: calc(54% - 480px * var(--px));
  width: calc(960px * var(--px));
  height: calc(540px * var(--px));
  opacity: 0;
  pointer-events: none;
  filter: brightness(1.15);
}
.stage :deep(img.on) {
  opacity: 1;
}
/* The straight-on sides are flatter: keep them clear of the text. */
.stage :deep(img.flat) {
  translate: 0 22px;
}
.wrap {
  padding-top: 64px;
}
.wrap p {
  margin-top: 14px;
  max-width: 21em;
  color: var(--color-parch-100);
}
.keys {
  position: absolute;
  left: 8%;
  right: 0;
  bottom: 48px;
  display: flex;
  justify-content: center;
  gap: 12px;
  pointer-events: none;
}
.keys button {
  pointer-events: auto;
}

@media (width > 820px) and (height <= 820px) {
  .room {
    height: 880px;
  }
  .stage :deep(img) {
    top: 0;
  }
  .wrap {
    padding-top: 48px;
  }
  .keys {
    bottom: 32px;
  }
}
@media (width <= 820px) {
  .room {
    --px: 1;
    height: 690px;
  }
  .stage {
    top: 176px;
  }
  .stage :deep(img) {
    top: 0;
    left: calc(50% - 480px);
  }
  .stage :deep(img.flat) {
    translate: none;
  }
  .wrap {
    padding-top: 32px;
  }
  .keys {
    left: 0;
    bottom: 24px;
  }
}
</style>
