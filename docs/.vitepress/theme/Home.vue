<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { sections, articles } from '../navigation.mjs'
import Shield from './Shield.vue'

const { lang } = useData()
const en = computed(() => lang.value === 'en-US')
const url = slug => withBase((en.value ? '/' : '/zh/') + slug + '.html')
const title = slug => articles.find(p => p[0] === slug)[en.value ? 2 : 1]
const routes = [
  ['standalone', 'Paper / Folia', '单服安装，默认使用本地 SQLite。', 'Run one server with built-in SQLite storage.'],
  ['velocity', 'Velocity', '连接 Velocity 代理和各台子服。', 'Connect your Velocity proxy to each game server.'],
  ['bungee', 'BungeeCord', '安装 BungeeCord 模块，配置共享数据库。', 'Set up the BungeeCord module and a shared database.']
]
const icons = {
  standalone: 'M12 2 3 7v10l9 5 9-5V7L12 2Zm0 10 9-5M3 7l9 5v10M7.5 4.5l9 5',
  velocity: 'M13 2 4 14h7l-1 8 10-13h-8l1-7Z',
  bungee: 'M8 3h8v6H8zM2 16h7v5H2zm13 0h7v5h-7zM12 9v4m-6.5 3v-3h13v3',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14',
  layers: 'M12 2 2 7l10 5 10-5L12 2ZM2 12l10 5 10-5M2 17l10 5 10-5',
  settings: 'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'
}
const groups = ['book', 'layers', 'settings']
</script>

<template>
  <main class="home" id="main-content">
    <header>
      <div class="intro">
        <div class="kicker">
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path :d="icons.book"/></svg>
          {{ en ? 'Minecraft Java Handbook' : 'Minecraft Java 插件手册' }}
        </div>
        <h1>Titan<span>Bans</span></h1>
        <p>{{ en ? 'Set up TitanBans on a single server or a network. Learn how to apply rules, review player history and handle appeals in game.' : '从单服到群组服，了解如何安装 TitanBans，在游戏里按规则处罚玩家、查询历史记录和处理申诉。' }}</p>
        <div class="actions">
          <a class="btn" :href="url('quick-start')">{{ en ? 'Quick start' : '快速开始' }} <span aria-hidden="true">→</span></a>
          <a class="secondary" :href="url('compatibility')">{{ en ? 'Check compatibility' : '查看版本兼容性' }}</a>
        </div>
      </div>
      <Shield />
    </header>

    <h2>{{ en ? 'Install on your platform' : '按平台安装' }}</h2>
    <div class="routes">
      <a v-for="([slug, name, zh, english], i) in routes" :key="slug" :class="slug" :href="url(slug)">
        <div class="type">
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path :d="icons[slug]"/></svg>
          {{ i ? (en ? 'Network' : '群组服') : (en ? 'Standalone' : '单服') }}
          <span class="arrow" aria-hidden="true">→</span>
        </div>
        <strong>{{ name }}</strong>
        {{ en ? english : zh }}
      </a>
    </div>

    <nav class="shortcuts" :aria-label="en ? 'Common tasks' : '常用任务'">
      <a v-for="slug in ['first-case', 'roles', 'cases', 'questions']" :key="slug" :href="url(slug)">{{ title(slug) }} <span aria-hidden="true">→</span></a>
    </nav>
    <div class="links">
      <section v-for="(group, i) in sections.slice(1, 4)" :key="group[0]">
        <h2>
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path :d="icons[groups[i]]"/></svg>
          {{ group[en ? 1 : 0] }}
        </h2>
        <a v-for="[slug] in group.slice(2)" :key="slug" :href="url(slug)">{{ title(slug) }} <span class="arrow" aria-hidden="true">→</span></a>
      </section>
    </div>
    <footer>
      <a :href="url('support')">{{ title('support') }}</a>
      <a :href="url('api')">{{ en ? 'Developers' : '开发者' }}</a>
      <span>MizukiLab</span>
    </footer>
  </main>
</template>

<style scoped>
.home {
  --ink: #162d32;
  --accent: #078570;
  --muted: #50636a;
  --line: #dce8e5;
  max-width: clamp(1160px, 75vw, 1640px);
  margin: auto;
  padding: 0 clamp(32px, 3.4vw, 72px);
  color: var(--ink);
  container-type: inline-size;
}
.dark .home {
  --ink: #eef9f8;
  --accent: #60e7c2;
  --muted: #b4c5c6;
  --line: #333f42;
}
header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: clamp(36px, 4cqw, 60px) 0;
  gap: 3%;
  border-bottom: 1px solid var(--line);
  margin-bottom: 30px;
}
.intro { flex: 1; min-width: 0 }
.emblem {
  width: min(41%, 530px);
  color: var(--accent);
  background: radial-gradient(closest-side, #3de5b32e, transparent);
}
.icon {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.kicker, .type, h2, .actions, .actions a, .shortcuts, footer {
  display: flex;
  align-items: center;
  gap: 10px;
}
.kicker, .type {
  font-size: 12px;
  line-height: 1.4;
  font-weight: 650;
  letter-spacing: .095em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}
.kicker .icon { width: 17px }
h1 {
  font-size: clamp(46px, 6.4cqw, 78px);
  line-height: 1.07;
  font-weight: 750;
  letter-spacing: -.045em;
  margin: 15px 0;
}
h1 span, h2 .icon { color: var(--accent) }
p {
  max-width: 565px;
  font-size: clamp(16px, 1.5cqw, 18px);
  line-height: 1.7;
  color: var(--muted);
  text-wrap: pretty;
}
.actions { flex-wrap: wrap; margin-top: 24px }
.actions a {
  justify-content: center;
  min-height: 43px;
  padding: 8px 18px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 2px 3px #003d3008;
}
.btn { color: white; background: #08796a; border: 1px solid #006655 }
.btn span { font-size: 18px }
.btn:hover { background: #055f55 }
.secondary { border: 1px solid var(--line) }
.secondary:hover { background: var(--vp-c-brand-soft) }
h2 { font-size: 21px; font-weight: 670; line-height: 1.4; letter-spacing: -.03em; margin-bottom: 16px }
.routes, .links { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(12px, 1.6cqw, 24px) }
.routes a {
  display: block;
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: clamp(16px, 1.85cqw, 26px);
  font-size: 14px;
  line-height: 1.6;
  color: var(--muted);
  background: linear-gradient(120deg, var(--vp-c-bg), var(--vp-c-bg-alt));
  box-shadow: 0 3px 6px #11383204, 0 1px 2px #11383208;
  transition: box-shadow .2s, border-color .2s;
}
.type { font-size: 11px; color: var(--muted) }
.type .icon {
  width: 36px;
  height: 36px;
  padding: 7px;
  border-radius: 10px;
  background: var(--vp-c-brand-soft);
  color: var(--accent);
}
.velocity .icon { background: #629cff22; color: #387fd8 }
.bungee .icon { background: #9867fd20; color: #8357d8 }
.dark .velocity .icon { color: #8dbfff }
.dark .bungee .icon { color: #bf9fff }
strong { display: block; margin: 14px 0 4px; font-size: 20px; font-weight: 650; color: var(--ink); letter-spacing: -.03em }
.arrow { margin-left: auto; font-size: 18px; font-weight: 400; color: var(--muted); opacity: .7 }
.routes a:hover { border-color: var(--accent); box-shadow: 0 5px 16px #0e947117 }
a:hover .arrow { opacity: 1; color: var(--accent) }
a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px }
.shortcuts { flex-wrap: wrap; gap: 8px 24px; margin: 18px 0 36px }
.shortcuts a, footer a { font-size: 14px; font-weight: 550; color: var(--vp-c-brand-1) }
.shortcuts a:hover, footer a:hover { text-decoration: underline; text-underline-offset: 4px }
.links { gap: clamp(20px, 3.5cqw, 56px) }
.links h2 { font-size: 18px; margin-bottom: 10px }
.links a {
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid var(--line);
  padding: 10px 0;
  font-size: 15px;
  color: var(--muted);
}
.links a:hover { color: var(--vp-c-brand-1) }
footer { margin-top: 32px; padding: 22px 0 36px; border-top: 1px solid var(--line); font-size: 13px; color: var(--muted); flex-wrap: wrap; gap: 18px }
footer span { margin-left: auto }
@media (max-width: 760px) {
  .home { padding: 0 22px }
}
@container (max-width: 770px) {
  .actions a { padding-inline: 13px }
  .emblem { width: 36% }
  .type { letter-spacing: .04em; gap: 7px }
  .type .icon { width: 31px; height: 31px; padding: 6px }
  strong { font-size: 18px }
}
@container (max-width: 620px) {
  header { padding: 32px 0 27px; margin-bottom: 24px }
  .kicker { font-size: clamp(9px, 2.8cqw, 12px); letter-spacing: .06em; gap: 6px }
  .emblem { position: absolute; right: -3%; top: 21px; width: min(37%, 168px) }
  h1 { font-size: clamp(32px, 11.6cqw, 54px); margin: 9px 0 max(18px, 5cqw) }
  p { font-size: 15px }
  .actions { margin-top: 18px; gap: 8px }
  .actions a { padding: 7px 10px; font-size: 13px; gap: 5px; min-height: 40px }
  .routes, .links { grid-template-columns: 1fr }
  .type .icon { position: absolute; left: 15px; top: 16px; width: 34px; height: 34px }
  .routes a { padding: 15px 16px 16px 62px; position: relative }
  .type { line-height: 16px }
  strong { margin: 2px 0 4px }
  h2 { font-size: 19px }
  .shortcuts { gap: 10px 20px; margin-bottom: 28px }
}
@container (max-width: 290px) {
  .actions a { padding-inline: 7px; font-size: 12px }
}
</style>
