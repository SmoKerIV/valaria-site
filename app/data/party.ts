import cleric from '~/assets/sprites/party/cleric.png'
import mage from '~/assets/sprites/party/mage.png'
import rogue from '~/assets/sprites/party/rogue.png'
import warrior from '~/assets/sprites/party/warrior.png'

export const PARTY = [
  {
    name: 'Warrior',
    sprite: warrior,
    alt: 'The Warrior, in a red-plumed helmet, with a sword and shield',
    text: 'Stands in front and shields the others.',
  },
  {
    name: 'Cleric',
    sprite: cleric,
    alt: 'The Cleric, hooded, with a glowing staff',
    text: 'The only one who can get a downed ally back up.',
  },
  {
    name: 'Rogue',
    sprite: rogue,
    alt: 'The Rogue, masked, with a short blade and a bow',
    text: 'Moves six squares. The others move four.',
  },
  {
    name: 'Mage',
    sprite: mage,
    alt: 'The Mage, robed, with a burning staff',
    text: 'Fireball burns everyone it touches, your side too.',
  },
] as const
