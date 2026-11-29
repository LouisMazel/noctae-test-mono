// Un changement à releaser dans les trois packages : `pnpm change`
import { appendFileSync } from 'node:fs'

for (const name of ['core', 'utils', 'cli']) {
  appendFileSync(`packages/${name}/index.js`, `// ${new Date().toISOString()}\n`)
}
