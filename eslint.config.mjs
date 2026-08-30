import standardConfig from 'eslint-config-standard-kit'

export default [
  ...standardConfig({
    prettier: true,
    sortImports: true,
    node: true,
    typescript: true
  }),

  // Global ignores need to be in their own block:
  {
    // Typed by @mason/types, which is not on npm. node.js and node.d.ts are
    // CommonJS shims for the ./node entry, outside the TypeScript project:
    ignores: ['lib/*', 'tmp/*', 'Masonfile.*', 'node.js', 'node.d.ts']
  }
]
