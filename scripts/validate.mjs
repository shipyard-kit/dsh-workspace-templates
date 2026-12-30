import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.cwd())
const catalogPath = path.join(root, 'catalog.json')
if (!fs.existsSync(catalogPath)) throw new Error('catalog.json missing')

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
if (catalog.schemaVersion !== 1) throw new Error(`unexpected schemaVersion: ${catalog.schemaVersion}`)
if (catalog.license !== 'Apache-2.0') throw new Error(`unexpected license: ${catalog.license}`)
if (!Array.isArray(catalog.templates) || catalog.templates.length !== 12) {
  throw new Error(`expected 12 templates in catalog.json, found ${catalog.templates?.length}`)
}

const forbiddenPatterns = [
  /\/Users\//,
  /\/home\//,
  /AIza[0-9A-Za-z_-]{20,}/,
  /sk-[0-9A-Za-z_-]{20,}/,
  /ghp_[0-9A-Za-z]{20,}/,
  /AQ\.[0-9A-Za-z_-]{20,}/,
]

const sha256 = (s) => createHash('sha256').update(s, 'utf8').digest('hex')

for (const entry of catalog.templates) {
  for (const kind of ['yaml', 'md', 'json']) {
    const rel = entry.files?.[kind]
    if (!rel) throw new Error(`${entry.id} missing files.${kind}`)
    const full = path.join(root, rel)
    if (!fs.existsSync(full)) throw new Error(`missing file: ${rel}`)
    const text = fs.readFileSync(full, 'utf8')
    const actualHash = sha256(text)
    if (entry.sha256?.[kind] && entry.sha256[kind] !== actualHash) {
      throw new Error(`sha256 mismatch for ${rel}`)
    }
    for (const pat of forbiddenPatterns) {
      if (pat.test(text)) throw new Error(`hygiene violation (${pat}) in ${rel}`)
    }
    if (kind === 'json') {
      const obj = JSON.parse(text)
      if (obj.id !== entry.id) throw new Error(`${rel} id mismatch`)
      if (obj.hasHumanGate === true) {
        if (obj.workspaceTemplate?.isolationMode !== 'isolated') {
          throw new Error(`${rel} hasHumanGate requires isolationMode=isolated`)
        }
        if (obj.workspaceTemplate?.isolationOptions?.credentialsPolicy !== 'layered-ro') {
          throw new Error(`${rel} hasHumanGate requires credentialsPolicy=layered-ro`)
        }
      }
    }
    if (kind === 'md') {
      if (!text.startsWith('---\n') || !text.includes('\n---\n')) {
        throw new Error(`${rel} missing YAML frontmatter fences`)
      }
      if (!text.includes('## Prompt (ZH)') || !text.includes('## Prompt (EN)')) {
        throw new Error(`${rel} missing required Prompt sections`)
      }
    }
  }
}

console.log(`VALIDATE_OK: ${catalog.templates.length} templates × 3 formats (yaml/md/json) verified.`)
