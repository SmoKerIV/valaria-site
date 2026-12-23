import type { AppConfigInput } from '@nuxt/schema'

// A plain object: Nitro reads this file too, and auto-imports are off there.
export default {
  ui: {
    colors: {
      primary: 'torch',
      neutral: 'parch',
    },
    // The scoreboard's page buttons, in the shape of the site's own (the key utilities in main.css).
    button: {
      slots: { base: 'key' },
      variants: {
        size: {
          md: { base: 'px-5 pt-1 pb-[7px] text-[1.3125rem] gap-2' },
        },
      },
      compoundVariants: [
        { color: 'primary', variant: 'solid', class: 'key-torch bg-torch-200 hover:bg-torch-200 active:bg-torch-200' },
        { color: 'neutral', variant: 'ghost', class: 'key-bare' },
      ],
    },
    pagination: {
      slots: { list: 'gap-1 max-sm:gap-0', item: 'min-w-11 px-0' },
    },
    skeleton: {
      base: 'rounded-none bg-ink-2',
    },
    // Phosphor in place of Nuxt UI's default icon set.
    icons: {
      chevronDoubleLeft: 'i-ph-caret-double-left',
      chevronDoubleRight: 'i-ph-caret-double-right',
      chevronLeft: 'i-ph-caret-left',
      chevronRight: 'i-ph-caret-right',
      ellipsis: 'i-ph-dots-three',
      loading: 'i-ph-spinner-gap',
    },
  },
} satisfies AppConfigInput
