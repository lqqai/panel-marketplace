#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const PLUGINS_DIR = path.join(ROOT, 'plugins')
const VALID_KINDS = new Set(['tool-pack', 'compose-app', 'service-extension'])
const VALID_CATS = new Set(['diag', 'tunnel', 'security', 'storage', 'general'])
const ID_RE = /^[a-z0-9][a-z0-9-]{1,47}$/

let errors = 0
const fail = (msg) => { console.error('[FAIL]', msg); errors++ }

if (!fs.existsSync(PLUGINS_DIR)) {
  console.error('plugins/ directory not found')
  process.exit(1)
}

const dirs = fs.readdirSync(PLUGINS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
const seen = new Set()

for (const dir of dirs) {
  const base = path.join(PLUGINS_DIR, dir)
  const mp = path.join(base, 'manifest.json')
  if (!fs.existsSync(mp)) { fail(`${dir}: missing manifest.json`); continue }
  if (!fs.existsSync(path.join(base, 'icon.svg'))) fail(`${dir}: missing icon.svg`)
  if (!fs.existsSync(path.join(base, 'README.md'))) fail(`${dir}: missing README.md`)
  let m
  try { m = JSON.parse(fs.readFileSync(mp, 'utf8')) } catch (e) { fail(`${dir}: invalid JSON (${e.message})`); continue }
  if (m.schema_version !== 1) fail(`${dir}: schema_version must be 1`)
  if (!ID_RE.test(m.id || '') || m.id !== dir) fail(`${dir}: id must match directory name and pattern`)
  if (seen.has(m.id)) fail(`${dir}: duplicate id ${m.id}`)
  seen.add(m.id)
  if (!VALID_KINDS.has(m.kind)) fail(`${dir}: invalid kind ${m.kind}`)
  if (!VALID_CATS.has(m.category)) fail(`${dir}: invalid category ${m.category}`)
  if (!m.name?.zh || !m.name?.en) fail(`${dir}: name.zh and name.en are required`)
  if (!m.description?.zh || !m.description?.en) fail(`${dir}: description.zh and description.en are required`)
  if (!m.version || !m.author || !m.license) fail(`${dir}: version, author, license required`)
  const raw = JSON.stringify(m)
  if (/rm\s+-rf\s+\/|curl[^"]+\|\s*(?:sh|bash)\s+-c\s+['"]?\$/i.test(raw)) {
    fail(`${dir}: suspicious shell command pattern detected`)
  }
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`)
  process.exit(1)
}
console.log(`Validated ${dirs.length} plugin manifest(s) cleanly.`)
