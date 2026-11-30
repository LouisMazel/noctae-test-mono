import { defineConfig } from 'relizy'

export default defineConfig({
  monorepo: {
    groups: [
      { name: 'lib', title: 'Bibliothèque', versionMode: 'selective', packages: ['packages/core', 'packages/utils'] },
      { name: 'tools', title: 'Outils', versionMode: 'independent', packages: ['packages/cli'] },
    ],
  },
  publish: {
    access: 'public',
    registry: 'http://localhost:4899/',
  },
  changelog: {
    groupByPr: true,
    rootChangelog: false,
  },
})
