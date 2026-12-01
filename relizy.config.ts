import { existsSync } from 'node:fs'
import { defineConfig } from 'relizy'

export default defineConfig({
  monorepo: {
    groups: [
      { name: 'lib', title: 'Bibliothèque', versionMode: 'selective', packages: ['packages/core', 'packages/utils'] },
      { name: 'tools', title: 'Outils', versionMode: 'independent', packages: ['packages/cli'] },
    ],
  },
  release: {
    social: false,
    report: { status: 'auto' },
  },
  publish: {
    access: 'public',
    staged: true,
  },
  changelog: {
    groupByPr: true,
    rootChangelog: true,
  },
  hooks: {
    'before:provider-release': () => {
      if (existsSync('/tmp/noctae-fail-forge')) {
        throw new Error('forge en panne')
      }
    },
  },
})
