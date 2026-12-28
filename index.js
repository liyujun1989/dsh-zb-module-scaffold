import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const skillFile = fileURLToPath(new URL('./skill/SKILL.md', import.meta.url))
const raw = readFileSync(skillFile, 'utf8')
const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
if (!match) throw new Error('zb-module-scaffold: missing SKILL.md frontmatter')

const meta = {}
for (const line of match[1].split(/\r?\n/)) {
  const field = /^([a-zA-Z]+):\s*(.*)$/.exec(line)
  if (field) meta[field[1]] = field[2].trim()
}
if (!meta.name || !meta.description) {
  throw new Error('zb-module-scaffold: SKILL.md requires name and description')
}

export const inject = ['skills']

export function apply(ctx) {
  return ctx.skills.register({
    name: meta.name,
    description: meta.description,
    content: match[2].trim(),
    source: 'bundled',
  })
}
