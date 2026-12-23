<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import type { Run } from '~/data/scoreboard'
import { computed, nextTick, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { useRuntimeConfig } from '#imports'
import { resultOf } from '~/data/scoreboard'

const PER_PAGE = 10

/** A row without a run is a placeholder while the runs load. */
interface Row { id: number, run?: Run }

const { scoreboardUrl, scoreboardBody } = useRuntimeConfig().public
const state = shallowRef<'loading' | 'ready' | 'failed'>('loading')
const runs = shallowRef<Run[]>([])
const page = shallowRef(1)

async function load() {
  state.value = 'loading'
  try {
    const answer = await $fetch<Run[]>(scoreboardUrl, {
      method: 'POST',
      body: scoreboardBody,
      timeout: 10000,
      retry: 0,
    })
    if (!Array.isArray(answer))
      throw new TypeError('The scoreboard did not send a list')
    runs.value = answer
    page.value = 1
    state.value = 'ready'
  }
  catch {
    state.value = 'failed'
  }
}
onMounted(load)

const start = computed(() => (page.value - 1) * PER_PAGE)
const rows = computed<Row[]>(() => {
  if (state.value === 'loading')
    return Array.from({ length: PER_PAGE }, (_, id) => ({ id }))
  if (state.value === 'failed')
    return []
  return runs.value.slice(start.value, start.value + PER_PAGE).map(run => ({ id: run.place, run }))
})
const range = computed(() => {
  if (state.value === 'loading')
    return 'Loading runs'
  return rows.value.length
    ? `${start.value + 1} to ${start.value + rows.value.length} of ${runs.value.length}`
    : ''
})

// Previous and Next switch off at the ends, which would drop keyboard focus: hand it to the page number.
const pager = useTemplateRef('pager')
watch(page, async () => {
  const focused = document.activeElement
  await nextTick()
  if (focused instanceof HTMLButtonElement && focused.disabled)
    pager.value?.querySelector<HTMLElement>('[aria-current="page"]')?.focus()
})

function column(id: string, header: string, th: string, td = ''): TableColumn<Row> {
  return {
    id,
    header,
    meta: {
      class: { th: `${th} ${id}`, td: `${td} ${id}` },
    },
  }
}
const columns = [
  column('rank', 'Rank', 'text-left', 'text-left'),
  column('player', 'Player', 'text-left', 'text-left text-parch-100'),
  column('result', 'Result', 'text-left', 'text-left'),
  column('heat', 'Heat', ''),
  column('rooms', 'Rooms', ''),
  column('candles', 'Candles', ''),
  column('rounds', 'Rounds', ''),
]
const tableUi = {
  root: 'overflow-visible',
  base: 'table-fixed w-full',
  separator: 'hidden',
  tbody: 'divide-y-0',
  th: 'p-0 text-right font-normal text-parch-300 whitespace-nowrap',
  td: 'p-0 text-right text-parch-200',
  empty: 'p-0 text-left whitespace-normal text-parch-200',
}
</script>

<template>
  <div>
    <div class="board" :class="{ filled: rows.length }">
      <UTable
        :data="rows" :columns="columns" :ui="tableUi" :aria-busy="state === 'loading'"
        :get-row-id="(row: Row) => String(row.id)" caption="Runs, best first"
        :meta="{ class: { tr: row => [row.original.run?.won && 'won', (row.original.run?.place ?? 99) <= 3 && 'top'].filter(Boolean).join(' ') } }"
      >
        <template #rank-cell="{ row: { original: { run } } }">
          <template v-if="run">
            {{ run.place }}
          </template>
          <USkeleton v-else class="h-5 w-6" />
        </template>
        <template #player-cell="{ row: { original: { run } } }">
          <template v-if="run">
            <span class="block truncate leading-snug">{{ run.name }}</span>
            <!-- Phones have no room for the result column, so the same words sit under the name. -->
            <small>{{ resultOf(run) }}</small>
          </template>
          <USkeleton v-else class="h-5 w-3/5" />
        </template>
        <template #result-cell="{ row: { original: { run } } }">
          <template v-if="run">
            {{ resultOf(run) }}
          </template>
          <USkeleton v-else class="h-5 w-3/5" />
        </template>
        <template #heat-cell="{ row: { original: { run } } }">
          {{ run?.heat }}
        </template>
        <template #rooms-cell="{ row: { original: { run } } }">
          <template v-if="run">
            {{ run.rooms }}<span class="total"> / {{ run.rooms_total }}</span>
          </template>
        </template>
        <template #candles-cell="{ row: { original: { run } } }">
          {{ run?.candles }}
        </template>
        <template #rounds-cell="{ row: { original: { run } } }">
          {{ run?.rounds }}
        </template>

        <template #empty>
          <div class="flex flex-col items-start gap-5 pt-6" role="status">
            <template v-if="state === 'failed'">
              <p>The scoreboard can’t be reached right now.</p>
              <button type="button" class="key key-stone" @click="load">
                Try again
              </button>
            </template>
            <template v-else>
              <p>No runs yet. The first one could be yours.</p>
              <NuxtLink to="/download" class="key key-torch">
                Download Valaria
              </NuxtLink>
            </template>
          </div>
        </template>
      </UTable>
      <noscript><p class="mt-4">The scoreboard needs JavaScript to show its runs.</p></noscript>
    </div>

    <div ref="pager" class="pager">
      <p role="status">
        {{ range }}
      </p>
      <UPagination
        v-if="state === 'ready' && runs.length > PER_PAGE"
        v-model:page="page" :total="runs.length" :items-per-page="PER_PAGE"
        variant="ghost" :show-controls="false" aria-label="Scoreboard pages"
      >
        <template #prev>
          <UButton color="neutral" variant="ghost" label="Previous" class="max-md:min-w-11 max-md:px-0 max-md:text-[1.125rem] max-[400px]:text-[0.9375rem]" />
        </template>
        <template #next>
          <UButton color="neutral" variant="ghost" label="Next" class="max-md:min-w-11 max-md:px-0 max-md:text-[1.125rem] max-[400px]:text-[0.9375rem]" />
        </template>
      </UPagination>
    </div>
  </div>
</template>

<style scoped>
/* Room for a full page of ten from the start, so nothing below ever jumps. */
.board {
  --row: 50px;
  --head: 50px;
  min-height: calc(var(--row) * 10 + var(--head));
}
.board :deep(thead tr) {
  height: var(--head);
}
.board :deep(tbody tr) {
  height: var(--row);
}
.board :deep(th),
.board :deep(td) {
  padding: 0 16px 3px;
  font-size: 1.3125rem;
  line-height: 1.1;
  box-shadow: inset 0 -1px 0 var(--color-ink-3);
}
.board :deep(th) {
  font-size: 1.1875rem;
}
.board:not(.filled) :deep(tbody td) {
  padding: 0;
  box-shadow: none;
}
.filled :deep(tbody tr:hover) {
  background: var(--color-ink-1);
}
.board :deep(.rank) {
  width: 104px;
  padding-left: 0;
}
.board :deep(th.player) {
  width: 24%;
}
.board :deep(th.result) {
  width: 22%;
}
.board :deep(.rounds) {
  padding-right: 0;
}
small {
  display: none;
}
.board :deep(.won .result),
.board :deep(.won small) {
  color: var(--color-torch-400);
}
.board :deep(.top .rank),
.board :deep(.top .player) {
  color: var(--color-torch-200);
}
.pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 44px;
  margin-top: 24px;
}

@media (width <= 820px) {
  .board {
    --row: 64px;
    --head: 42px;
  }
  .board :deep(th),
  .board :deep(td) {
    padding: 0 0 2px;
    font-size: 1.125rem;
  }
  .board :deep(th) {
    font-size: 0.875rem;
  }
  .board :deep(.rank) {
    width: 36px;
  }
  .board :deep(th.player) {
    width: auto;
  }
  .board :deep(.heat) {
    width: 28px;
  }
  .board :deep(.rooms) {
    width: 46px;
  }
  .board :deep(.candles) {
    width: 53px;
  }
  .board :deep(.rounds) {
    width: 51px;
  }
  .board :deep(.result),
  .total {
    display: none;
  }
  small {
    display: block;
    font-size: 0.9375rem;
    color: var(--color-parch-300);
  }
  .pager {
    flex-direction: column-reverse;
    gap: 8px;
    min-height: 90px;
    margin-top: 16px;
  }
}
</style>
