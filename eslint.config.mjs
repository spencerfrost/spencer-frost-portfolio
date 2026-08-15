// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import prettier from 'eslint-config-prettier/flat'
import vue from 'eslint-plugin-vue'

// Prettier owns formatting. `lint:fix` runs eslint after prettier, so any
// stylistic rule left enabled here gets the last word and undoes it — keep
// this config last so those rules stay off.
export default withNuxt({
  plugins: { vue },
}).append(prettier)
