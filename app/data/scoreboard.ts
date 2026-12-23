/** One player's best run, as the scoreboard sends it: already ranked, best first. */
export interface Run {
  place: number
  name: string
  won: boolean
  heat: number
  floor: number
  rooms: number
  rooms_total: number
  rounds: number
  candles: number
}

const FLOORS: Record<number, string> = { 1: 'Cellars', 2: 'Ossuary', 3: 'Crypt' }

export function resultOf(run: Run) {
  if (run.won)
    return 'Won'
  const floor = FLOORS[run.floor]
  return floor
    ? `Fell in the ${floor}`
    : 'Fell'
}
