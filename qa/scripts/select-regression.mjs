import { readFileSync } from 'node:fs'

// files: файл коду -> папки колекції; folders: опис тестів (його читає LLM)
const { files } = JSON.parse(readFileSync('qa/regression-map.json', 'utf8'))
const changed = readFileSync(0, 'utf8').split('\n').filter(Boolean)

const folders = new Set()
for (const file of changed) {
  for (const folder of files[file] ?? []) folders.add(folder)
}
console.log([...folders].join('\n'))
