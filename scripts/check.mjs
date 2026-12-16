import './check-actions.mjs'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { articles, sections, flatten } from '../docs/.vitepress/navigation.mjs'

import { settings } from '../docs/.vitepress/theme/settings.mjs'

for (const platform of ['single', 'velocity', 'bungee']) {
  for (const policy of [undefined, 'deny', 'allow']) {
    const { files } = settings(platform, 'sqlite', 'plugin-message', policy)
    const owner = platform === 'single' ? 'server.yml' : 'node.yml'
    assert.ok(files[owner].includes('login:\n  database-failure-policy: ' + (policy ?? 'deny') + '\n'))
    if (platform !== 'single') assert.doesNotMatch(files['server.yml'], /^login:/m)
  }
}
assert.throws(() => settings('single', 'sqlite', 'plugin-message', 'invalid'), RangeError)

const base = process.env.DOCS_BASE || '/'
const dist = 'docs/.vitepress/dist/'
const read = file => readFileSync(file, 'utf8')
const pages = articles.map(row => row[0])
// Keep release labels and versioned filenames on compatibility pages. Ignore IPv4 examples.
const productVersion = /(?:\btitanbans(?:[-\w]*| java api)(?:\s+(?:version|版本))?[\s:：-]*v?\d+\.\d+|(?<![\d.])\d+\.\d+\.\d+(?![\d.]))/iu
for (const file of ['README.md', 'docs/.vitepress/theme/Home.vue', 'docs/.vitepress/theme/Builder.vue', 'docs/.vitepress/theme/settings.mjs', 'docs/.vitepress/navigation.mjs'])
  assert.doesNotMatch(read(file), productVersion, file + ' contains a release number')
assert.equal(new Set(pages).size, pages.length, 'Repeated sidebar entry')
const images = new Set()
let references = 0
for (const locale of ['', 'zh/']) {
  for (const [slug] of sections.flatMap(group => flatten(group.slice(2)))) {
    const [page, anchor] = slug.split('#')
    if (anchor) assert.ok(read(dist + locale + page + '.html').includes('id="' + anchor + '"'), locale + slug)
  }
  const files = readdirSync('docs/' + locale).filter(name => name !== 'index.md' && name.endsWith('.md'))
  assert.deepEqual(files.sort(), pages.map(slug => slug + '.md').sort())
  for (const route of [locale + 'index.html', ...pages.map(slug => locale + slug + '.html')]) {
    const html = read(dist + route)
    if (route === locale + 'index.html') {
      assert.match(html, /class="VPContent\b[^"]*\bhas-sidebar\b/, route + ' missing Wiki sidebar')
      assert.match(html, /Titan<span[^>]*>Bans<\/span>/, route + ' missing two-tone title')
      assert.ok(html.includes('class="emblem"'), route + ' missing shield')
      assert.ok(html.includes('href="' + base + locale + 'quick-start.html"'), route + ' missing quick start')
    }
    assert.ok(html.includes('TitanBans Wiki'), route + ' title')
    const alternate = (locale ? '' : 'zh/') + route.slice(locale.length)
    assert.ok(existsSync(dist + alternate), route + ' missing translation')
    const language = locale ? 'zh-CN' : 'en-US'
    assert.ok(html.includes('<html lang="' + language + '"'), route + ' language')
    const source = read('docs/' + route.replace(/\.html$/, '.md'))
    if (!locale) assert.doesNotMatch(source, /[\u3400-\u9fff]/u, route)
    assert.doesNotMatch(source, /@@|§|TODO|FIXME/, route)
    if (!route.endsWith('compatibility.html'))
      assert.doesNotMatch(source, productVersion, route + ' should not pin a TitanBans release')
    if (route === locale + 'api.html') {
      for (const page of ['index.html', 'search.html'])
        assert.ok(html.includes('href="' + base + 'api/reference/' + page + '" target="_blank"'), route + ' missing direct Javadoc link to ' + page)
    }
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
const api = 'api/reference/'
for (const file of ['index.html', 'search.html', 'type-search-index.js', 'member-search-index.js',
  'net/mizukilab/titanbans/api/TitanBansAPI.html', 'net/mizukilab/titanbans/api/TitanBansAccess.html'])
  assert.ok(existsSync(dist + api + file), 'Missing Javadoc file ' + file)
let apiPages = 0
for (const file of readdirSync(dist + api, { recursive: true })) {
  if (!file.endsWith('.html')) continue
  const route = api + file.replaceAll('\\', '/')
  const html = read(dist + route)
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  assert.ok(title, 'Missing Javadoc title in ' + route)
  assert.doesNotMatch(title, productVersion, route + ' versioned title')
  assert.doesNotMatch(html, /titanbans(?:-api)?\s+v?\d+\.\d+/i, route)
  for (const [,ref] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    if (/^(?:https?:|mailto:|data:|#)/.test(ref)) continue
    const path = decodeURI(new URL(ref, 'https://example.org' + base + route).pathname)
    assert.ok(path.startsWith(base + api) && existsSync(dist + path.slice(base.length)), route + ' missing: ' + path)
    references++
  }
  apiPages++
}
console.log('Verified', apiPages, 'Javadoc pages and', pages.length * 2 + 2, 'pages,', references, 'local references and', images.size, 'screenshots at', base)
