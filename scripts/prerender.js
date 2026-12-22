// Mengisi <div id="root"> di dist/index.html dengan HTML halaman yang sudah jadi,
// supaya mesin pencari dan pratinjau tautan langsung melihat isi tanpa menjalankan JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const ssrDir = resolve('dist-ssr')
const htmlPath = resolve('dist/index.html')

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const html = await readFile(htmlPath, 'utf8')
const placeholder = '<div id="root"></div>'
if (!html.includes(placeholder)) throw new Error(`${placeholder} tidak ditemukan di dist/index.html`)

const output = html.replace(placeholder, () => `<div id="root">${render()}</div>`)
await writeFile(htmlPath, output)
await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerender selesai: dist/index.html (${(output.length / 1024).toFixed(1)} KB)`)
