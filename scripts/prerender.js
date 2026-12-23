// Membuat HTML jadi untuk halaman utama dan setiap halaman layanan, supaya mesin pencari
// dan pratinjau tautan langsung melihat isinya tanpa menjalankan JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const dist = resolve('dist')
const ssrDir = resolve('dist-ssr')
const placeholder = '<div id="root"></div>'

const { render, landingPages } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

async function readTemplate(file) {
  const html = await readFile(resolve(dist, file), 'utf8')
  if (!html.includes(placeholder)) throw new Error(`${placeholder} tidak ditemukan di dist/${file}`)
  return html
}

// Halaman utama
const home = (await readTemplate('index.html')).replace(placeholder, () => `<div id="root">${render()}</div>`)
await writeFile(resolve(dist, 'index.html'), home)
console.log(`Prerender: / (${(home.length / 1024).toFixed(1)} KB)`)

// Halaman layanan: dist/<slug>/index.html, dibuka di /<slug>
const template = await readTemplate('landing.html')
for (const page of landingPages) {
  const html = template
    .replaceAll('%PAGE_TITLE%', () => escapeHtml(page.title))
    .replaceAll('%PAGE_DESCRIPTION%', () => escapeHtml(page.description))
    .replaceAll('%PAGE_URL%', () => page.url)
    .replace('%PAGE_JSON_LD%', () => JSON.stringify(page.jsonLd).replace(/</g, '\\u003c'))
    .replace(placeholder, () => `<div id="root" data-page="${page.slug}">${page.render()}</div>`)
  if (html.includes('%PAGE_')) throw new Error(`Ada isian yang belum terganti di /${page.slug}`)
  await mkdir(resolve(dist, page.slug), { recursive: true })
  await writeFile(resolve(dist, page.slug, 'index.html'), html)
  console.log(`Prerender: /${page.slug} (${(html.length / 1024).toFixed(1)} KB)`)
}

await rm(resolve(dist, 'landing.html'))
await rm(ssrDir, { recursive: true, force: true })
