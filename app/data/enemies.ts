import bloatedCorpse from '~/assets/sprites/enemies/bloated_corpse.png'
import boneKnitter from '~/assets/sprites/enemies/bone_knitter.png'
import boneThrower from '~/assets/sprites/enemies/bone_thrower.png'
import chainWarder from '~/assets/sprites/enemies/chain_warder.png'
import cryptWarden from '~/assets/sprites/enemies/crypt_warden.png'
import drownedGrasper from '~/assets/sprites/enemies/drowned_grasper.png'
import emberHusk from '~/assets/sprites/enemies/ember_husk.png'
import ghoul from '~/assets/sprites/enemies/ghoul.png'
import gorgedRat from '~/assets/sprites/enemies/gorged_rat.png'
import mireStalker from '~/assets/sprites/enemies/mire_stalker.png'
import ossuarySentry from '~/assets/sprites/enemies/ossuary_sentry.png'
import rat from '~/assets/sprites/enemies/rat.png'
import skeletonArcher from '~/assets/sprites/enemies/skeleton_archer.png'

export interface Enemy {
  name: string
  /** Four idle frames side by side. */
  sprite: string
  alt: string
  /** The game's own words. Keep them exactly as they are. */
  tip: string
}

export const ENEMIES: readonly Enemy[] = [
  {
    name: 'Rat',
    sprite: rat,
    alt: 'A lean grey rat',
    tip: 'Fast, fragile, swarms the exposed. Hold a doorway.',
  },
  {
    name: 'Gorged Rat',
    sprite: gorgedRat,
    alt: 'A huge, swollen rat with bloody teeth',
    tip: 'Fat on the dead, twice a Rat’s bulk and a worse bite.',
  },
  {
    name: 'Ghoul',
    sprite: ghoul,
    alt: 'A hunched green brute with long arms',
    tip: 'Bruiser. Keep it off your Cleric and Mage.',
  },
  {
    name: 'Skeleton Archer',
    sprite: skeletonArcher,
    alt: 'A hooded skeleton with a bow',
    tip: 'Kites and shoots the weakest. Step in to pin it.',
  },
  {
    name: 'Bloated Corpse',
    sprite: bloatedCorpse,
    alt: 'A swollen, split corpse',
    tip: 'Bursts when killed or crowded. Kill it far from you.',
  },
  {
    name: 'Bone Thrower',
    sprite: boneThrower,
    alt: 'A skeleton lifting a gravestone over its head',
    tip: 'Lobs gravestones from afar. Step off the marks.',
  },
  {
    name: 'Bone Knitter',
    sprite: boneKnitter,
    alt: 'A robed skeleton crouching with a staff of bones',
    tip: 'Stays back and mends the most hurt enemy each turn. Reach it first.',
  },
  {
    name: 'Mire Stalker',
    sprite: mireStalker,
    alt: 'A crouching brown creature with a long knife',
    tip: 'Stabs, then slips out of sight. Pin it to a wall or keep a shot ready.',
  },
  {
    name: 'Drowned Grasper',
    sprite: drownedGrasper,
    alt: 'A dripping grey figure with a hook',
    tip: 'Hooks from 2 tiles and drags you in, into the water. Keep the back line 3 away.',
  },
  {
    name: 'Ember Husk',
    sprite: emberHusk,
    alt: 'A charred body with glowing red cracks',
    tip: 'Burns everyone next to it as its turn starts. Hit it, then step away.',
  },
  {
    name: 'Ossuary Sentry',
    sprite: ossuarySentry,
    alt: 'An armoured skeleton with a round shield and a mace',
    tip: 'Heavy armour; weapons glance off. Burn it with spells that never miss, or fight it last.',
  },
  {
    name: 'Chain Warder',
    sprite: chainWarder,
    alt: 'A hooded jailer with a spiked flail',
    tip: 'Its flail knocks you back, harder into walls or bodies. Fight it in the open.',
  },
]

export const CRYPT_WARDEN: Enemy = {
  name: 'Crypt Warden',
  sprite: cryptWarden,
  alt: 'The Crypt Warden, tall and crowned, in dark striped armour, holding a great axe',
  tip: 'It watched the whole descent. What you repeat, it learns: read its tells. At half HP it roars and slams every turn.',
}
