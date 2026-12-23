import process from 'node:process'
import { createError, defineEventHandler } from 'h3'

// Made-up runs for `pnpm dev`. MOCK_SCOREBOARD=empty or =down shows the other two states.
const NAMES = [
  'Dunmore',
  'Sister Aude',
  'WWWWWWWWWWWWWWWW',
  '<b>x</b>',
  'Žofie Ångström',
]
const ROOMS_CLEARED: Record<number, number> = { 1: 3, 2: 6, 3: 9 }

const runs = Array.from({ length: 47 }, (_, i) => {
  const won = i < 14
  const floor = won
    ? 3
    : 3 - (i % 3)
  return {
    place: i + 1,
    name: NAMES[i] ?? `Player ${i + 1}`,
    won,
    heat: Math.max(0, 5 - Math.floor(i / 4)),
    floor,
    rooms: won ? 11 : ROOMS_CLEARED[floor],
    rooms_total: 11,
    rounds: 60 + i,
    candles: i % 2,
  }
})

export default defineEventHandler(async () => {
  await new Promise(resolve => setTimeout(resolve, 600))
  if (process.env.MOCK_SCOREBOARD === 'down')
    throw createError({ statusCode: 502 })
  return process.env.MOCK_SCOREBOARD === 'empty'
    ? []
    : runs
})
