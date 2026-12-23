import type { RouterConfig } from '@nuxt/schema'

// The router never scrolls: app.vue lands every new page, through ScrollSmoother when it is running.
export default <RouterConfig>{
  scrollBehavior: () => false,
}
