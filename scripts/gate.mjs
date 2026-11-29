// Pour les essais de Noctae : `touch /tmp/noctae-test-slow` ralentit la publication, `touch /tmp/noctae-test-fail`
// (ou la variable FAIL_PUBLISH en CI) la fait échouer, sans changer le commit.
import { existsSync } from 'node:fs'
import { setTimeout } from 'node:timers/promises'

if (existsSync('/tmp/noctae-test-slow')) {
  await setTimeout(45_000)
}
if (existsSync('/tmp/noctae-test-fail') || process.env.FAIL_PUBLISH) {
  console.error('Publication refusée pour l\'essai')
  process.exit(1)
}
