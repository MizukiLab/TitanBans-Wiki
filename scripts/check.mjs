import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { sections } from '../docs/.vitepress/navigation.mjs'

const base = process.env.DOCS_BASE || '/'
const dist = 'docs/.vitepress/dist/'
const read = file => readFileSync(file, 'utf8')
const pages = sections.flatMap(group => group.slice(2).map(row => row[0]))
assert.equal(new Set(pages).size, pages.length, 'Repeated sidebar entry')
const images = new Set()
let references = 0
for (const locale of ['', 'zh/']) {
  const files = readdirSync('docs/' + locale).filter(name => name !== 'index.md' && name.endsWith('.md'))
  assert.deepEqual(files.sort(), pages.map(slug => slug + '.md').sort())
  for (const route of [locale + 'index.html', ...pages.map(slug => locale + slug + '.html')]) {
    const html = read(dist + route)
    assert.ok(html.includes('TitanBans Wiki'), route + ' title')
    const alternate = (locale ? '' : 'zh/') + route.slice(locale.length)
    assert.ok(existsSync(dist + alternate), route + ' missing translation')
    const language = locale ? 'zh-CN' : 'en-US'
    assert.ok(html.includes('<html lang="' + language + '"'), route + ' language')
    const source = read('docs/' + route.replace(/\.html$/, '.md'))
    if (!locale) assert.doesNotMatch(source, /[\u3400-\u9fff]/u, route)
    assert.doesNotMatch(source, /@@|§|TODO|FIXME/, route)
    for (const [,ref] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:|data:|#)/.test(ref)) continue
      const path = decodeURI(new URL(ref, 'https://example.org' + base + route).pathname)
      assert.ok(path.startsWith(base), route + ' outside base: ' + path)
      const asset = path.slice(base.length) + (path.endsWith('/') ? 'index.html' : '')
      assert.ok(existsSync(dist + asset), route + ' missing: ' + asset)
      if (asset.startsWith('images/')) {
        assert.ok(asset.startsWith(locale ? 'images/zh/' : 'images/en/'), route + ' image language')
        images.add(asset)
      }
      references++
    }
  }
}
for (const lang of ['en', 'zh']) {
  const folder = 'images/' + lang + '/'
  for (const image of readdirSync('docs/public/' + folder))
    assert.ok(images.has(folder + image), 'Unused screenshot ' + image)
}
console.log('Verified', pages.length * 2 + 2, 'pages,', references, 'local references and', images.size, 'screenshots at', base)
