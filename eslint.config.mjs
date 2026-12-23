import antfu from '@antfu/eslint-config'

export default antfu({
  type: 'app',
  vue: true,
  typescript: true,
  formatters: false,
  ignores: ['public/**', 'pnpm-workspace.yaml'],
})
