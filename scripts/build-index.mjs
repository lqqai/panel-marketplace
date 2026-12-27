#!/usr/bin/env node
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const PLUGINS_DIR = path.join(ROOT, 'plugins')

const dirs = fs.readdirSync(PLUGINS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
const items = []
for (const dir of dirs) {
  const mp = path.join(PLUGINS_DIR, dir, 'manifest.json')
  const m = JSON.parse(fs.readFileSync(mp, 'utf8'))
  items.push({
    ...m,
    icon_url: `https://raw.githubusercontent.com/lqqai/panel-marketplace/main/plugins/${dir}/icon.svg`,
    readme_url: `https://raw.githubusercontent.com/lqqai/panel-marketplace/main/plugins/${dir}/README.md`,
  })
}

const index = {
  schema_version: 1,
  name: 'Panel Official Marketplace',
  repo: 'lqqai/panel-marketplace',
  generated_at: Math.floor(Date.now() / 1000),
  count: items.length,
  items,
}

const outPath = path.join(ROOT, 'index.json')
const content = JSON.stringify(index, null, 2) + '\n'
fs.writeFileSync(outPath, content, 'utf8')
console.log(`Generated index.json with ${items.length} plugin(s).`)

const privPEM = process.env.MARKETPLACE_SIGNING_KEY
if (privPEM && privPEM.trim()) {
  const key = crypto.createPrivateKey(privPEM)
  const sig = crypto.sign(null, Buffer.from(content, 'utf8'), key)
  fs.writeFileSync(path.join(ROOT, 'index.json.sig'), sig.toString('base64') + '\n', 'utf8')
  console.log('Signed index.json -> index.json.sig (Ed25519).')
}
