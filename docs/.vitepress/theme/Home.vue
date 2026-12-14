<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { sections, articles } from '../navigation.mjs'
const { lang } = useData()
const en = computed(() => lang.value === 'en-US')
const url = slug => withBase((en.value ? '/' : '/zh/') + slug + '.html')
const title = slug => articles.find(p => p[0] === slug)[en.value ? 2 : 1]
const routes = [
  ['standalone','Paper / Folia','一台服务器，使用本地 SQLite 起步。','One server with local SQLite storage.'],
  ['velocity','Velocity','代理管理规则，子服执行限制。','Publish rules to every backend from Velocity.'],
  ['bungee','BungeeCord','安装独立代理模块，连接共享数据库。','Install the BungeeCord module and share storage.']
]
</script>
<template>
  <main class="home" id="main-content">
    <header>
      <div>
        <div class="kicker">MINECRAFT JAVA &nbsp; / &nbsp; {{ en ? 'HANDBOOK' : '插件手册' }}</div>
        <h1>Titan<span>Bans</span></h1>
        <p>{{ en ? 'Choose a rule in game and preview the penalty based on the player’s history. Start with one server or manage your whole network.' : '在游戏里选择规则，根据玩家的历史记录预览处罚。单服可以直接开始，群组服也能统一管理。' }}</p>
        <a class="btn" :href="url('quick-start')">{{ en ? 'Quick start' : '快速开始' }}　→</a>
        <a class="secondary" :href="url('compatibility')">{{ en ? 'Check compatibility' : '查看版本兼容性' }}</a>
      </div>
      <svg class="emblem" viewBox="0 0 320 244" aria-hidden="true">
        <defs>
          <pattern id="grid" width="44" height="24" patternUnits="userSpaceOnUse"><path d="M0 12 22 0 44 12 22 24Z" stroke="currentColor" opacity=".16" fill="none"/></pattern>
          <g id="block"><path fill="#17645d" d="M0 0 44 24V68L0 44Z"/><path fill="#0b454c" d="M44 24 88 0V44L44 68Z"/><path fill="#67c3a3" d="M0 0 44-24 88 0 44 24Z"/><path fill="#42ac94" d="M0 0 44 24V34L0 10Z"/><path fill="#289888" d="M44 24 88 0V10L44 34Z"/></g>
        </defs>
        <path fill="url(#grid)" d="M0 0H320V244H0Z"/>
        <use href="#block" x="28" y="116"/><use href="#block" x="204" y="116"/>
        <use href="#block" x="72" y="140"/><use href="#block" x="160" y="140"/>
        <use href="#block" x="116" y="164"/><use href="#block" x="116" y="120"/>
        <g transform="translate(94 8) scale(3.3)">
          <path fill="#0d524e" d="M4 6h8V3h16v3h8v18h-4v6h-5v4h-4v3h-6v-3h-4v-4H8v-6H4z" stroke="#b7f5d7" stroke-width="2"/>
          <path fill="#7cf2b5" d="M10 13h5v4h3v4h4v-5h4v-5h5v8h-4v5h-4v4h-6v-4h-4v-5h-3z"/>
        </g>
      </svg>
    </header>
    <h2>{{ en ? 'Install on your platform' : '按平台安装' }}</h2>
    <div class="routes">
      <a v-for="(r,i) in routes" :key="r[0]" :href="url(r[0])">
        <small>0{{ i+1 }} / {{ i ? (en?'NETWORK':'群组服') : (en?'STANDALONE':'单服') }}</small>
        <strong>{{ r[1] }} <span>→</span></strong>
        {{ r[en?3:2] }}
      </a>
    </div>
    <nav class="shortcuts" :aria-label="en ? 'Common tasks' : '常用任务'">
      <a v-for="slug in ['first-case', 'roles', 'cases', 'questions']" :key="slug" :href="url(slug)">{{ title(slug) }} <span>→</span></a>
    </nav>
    <div class="links">
      <section v-for="group in sections.slice(1, 4)" :key="group[0]">
        <h2>{{ group[en?1:0] }}</h2>
        <a v-for="[slug] in group.slice(2)" :key="slug" :href="url(slug)">{{ title(slug) }} <span>→</span></a>
      </section>
    </div>
    <footer><a :href="url('support')">{{ title('support') }}</a>　/　<a :href="url('api')">{{ en ? 'Developers' : '开发者' }}</a>　/　MizukiLab</footer>
  </main>
</template>
<style scoped>
.home{max-width:clamp(1160px, 75vw, 1680px);margin:auto;padding:0 clamp(32px, 3vw, 64px)}
header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:64px 0 50px}
.emblem{width:min(30%, 320px);flex-shrink:0;color:var(--vp-c-brand-1)}
.kicker,small,footer{font:600 12px var(--vp-font-family-mono);letter-spacing:.08em;color:var(--vp-c-brand-1)}
h1{font-size:clamp(32px,5.1vw,66px);line-height:1.14;letter-spacing:-.055em;margin:18px 0}
span{color:var(--vp-c-brand-1)}
p{max-width:540px;color:var(--vp-c-text-2);font-size:18px;line-height:1.8;margin-bottom:27px}
.btn,.secondary{display:inline-block;font-size:15px;font-weight:600;padding:10px 18px;border-radius:9px}
.btn{background:#116b61;color:white;margin-right:8px}
.secondary{background:var(--vp-c-bg-alt)}
h2{font-size:20px;font-weight:650;margin-bottom:18px}
.routes,.links{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.routes a{border:1px solid var(--vp-c-divider);border-radius:14px;padding:23px 24px 26px;font-size:14px;color:var(--vp-c-text-2);background:var(--vp-c-bg-alt)}
strong{display:block;margin:12px 0 8px;font-size:22px;color:var(--vp-c-text-1);letter-spacing:-.03em}
.routes span,.links span{float:right}
.links{margin:48px auto;gap:44px}
.links a{display:block;border-bottom:1px solid var(--vp-c-divider);padding:11px 0;font-size:15px}
a:hover{color:var(--vp-c-brand-1);border-color:currentColor}
.btn:hover{background:#07554e;color:white}
footer{padding:18px 0 38px}
.shortcuts {display:flex;gap:14px 28px;flex-wrap:wrap;margin-top:22px}
.shortcuts a {font-size:14px;font-weight:550;color:var(--vp-c-brand-1)}
.shortcuts a:hover,.secondary:hover{text-decoration:underline;text-underline-offset:4px}
.routes a{transition:border-color .18s;background:linear-gradient(115deg,var(--vp-c-bg-alt),var(--vp-c-bg))}
.routes a:hover{border-color:var(--vp-c-brand-1)}
header>div{min-width:0}
header{position:relative;isolation:isolate}
header a{display:inline-block;margin-bottom:6px}
header:after{content:"";position:absolute;inset:0 0 0 60%;background:radial-gradient(closest-side,var(--vp-c-brand-soft),transparent);z-index:-1}
@media(max-width:900px){.routes a{padding:18px 16px}strong{font-size:19px}.links{gap:22px}}
@media(max-width:390px){.home .secondary,.home .btn{font-size:13px;padding:9px}.home .btn{margin-right:5px}}

@media(max-width:760px){.home{padding:0 22px}.emblem{position:absolute;right:0;top:40px;width:24%}.kicker{font-size:clamp(9px,2.6vw,12px)}header>div{width:100%}header:after{inset:30px 0 auto auto;width:28%;aspect-ratio:1}.routes,.links{grid-template-columns:1fr;gap:12px}header{padding:44px 0 36px}h1{font-size:clamp(28px,8.6vw,52px);margin-bottom:max(18px,6vw)}p{font-size:16px}.links{gap:30px}.btn,.secondary{font-size:14px;padding:10px 12px}}
</style>
