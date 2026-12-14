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
  ['velocity','Velocity','代理管理规则，子服执行限制。','Install on Velocity and each game server.'],
  ['bungee','BungeeCord','安装独立代理模块，连接共享数据库。','Connect BungeeCord to your game servers.']
]
</script>
<template>
  <main class="home" id="main-content">
    <header class="hero">
      <div class="container intro">
        <div class="copy">
          <div class="kicker">{{ en ? 'Minecraft server moderation' : 'Minecraft 服务器管理' }}</div>
          <h1>Titan<span>Bans</span></h1>
          <p>{{ en ? 'Apply rules, review cases and handle appeals in game. Run TitanBans on one server or across your network.' : '在游戏里按规则处罚玩家、查看记录和处理申诉。支持单服和群组服。' }}</p>
          <div class="actions">
            <a class="btn" :href="url('quick-start')">{{ en ? 'Quick start' : '快速开始' }} <span aria-hidden="true">→</span></a>
            <a class="secondary" :href="url('compatibility')">{{ en ? 'Check compatibility' : '查看兼容性' }}</a>
          </div>
        </div>
        <img class="guardian" :src="withBase('/guardian.svg')" width="740" height="610" alt="" fetchpriority="high">
      </div>
    </header>
    <div class="container directory">
      <h2>{{ en ? 'Install on your platform' : '按平台安装' }}</h2>
      <div class="routes">
        <a v-for="(r,i) in routes" :key="r[0]" :href="url(r[0])">
          <small>0{{ i+1 }} / {{ i ? (en?'NETWORK':'群组服') : (en?'STANDALONE':'单服') }}</small>
          <strong>{{ r[1] }} <span>→</span></strong>
          {{ r[en?3:2] }}
        </a>
      </div>
      <nav class="shortcuts" :aria-label="en ? 'Common tasks' : '常用任务'">
        <a v-for="slug in ['overview', 'installation', 'first-case', 'questions', 'faq']" :key="slug" :href="url(slug)">{{ title(slug) }} <span>→</span></a>
      </nav>
      <div class="links">
        <section v-for="group in sections.slice(1, 4)" :key="group[0]">
          <h2>{{ group[en?1:0] }}</h2>
          <a v-for="[slug] in group.slice(2)" :key="slug" :href="url(slug)">{{ title(slug) }} <span>→</span></a>
        </section>
      </div>
      <footer>
        <a :href="url('support')">{{ title('support') }}</a>
        <a :href="url('api')">{{ en ? 'Developers' : '开发者' }}</a>
        <a :href="url('javadoc')">Javadoc</a>
        <span>MizukiLab</span>
      </footer>
    </div>
  </main>
</template>
<style scoped>
.container{max-width:var(--vp-layout-max-width);margin:auto;padding:0 32px}
.hero{
  background:radial-gradient(ellipse 37% 86% at 76% 62%,#0b423f 0%,#0a2027 48%,transparent 100%),#090e16;
  overflow:hidden;color:#f4fafa
}
.intro{display:flex;align-items:center;position:relative;min-height:clamp(440px,min(46vw,65vh),950px)}
.copy{width:47%;position:relative;z-index:1;padding:64px 0}
.kicker,small,footer{font:600 12px var(--vp-font-family-mono);letter-spacing:.08em;color:var(--vp-c-brand-1)}
.kicker{display:flex;align-items:center;gap:12px;text-transform:uppercase;color:#70e4c4;letter-spacing:.14em}
.kicker:before{content:"";width:28px;height:2px;background:currentColor}
h1{font-size:clamp(62px,7.4vw,156px);line-height:1.06;letter-spacing:-.046em;margin:16px 0 22px;font-weight:800}
span{color:var(--vp-c-brand-1)}
h1 span{color:#6febc8}
p{max-width:min(100%, 28em);color:#bdcad4;font-size:clamp(16px,1.4vw,24px);line-height:1.7;text-wrap:pretty}
.actions{display:flex;align-items:center;gap:28px;margin-top:34px;font-size:15px;font-weight:650}
.btn{display:flex;align-items:center;gap:22px;padding:14px 24px;border-radius:8px;background:#69e9c5;color:#092625}
.btn span{color:inherit;font-size:20px}
.hero .btn:hover{background:#a0ffe3;color:#092625}
.hero .secondary:hover{color:#78f1d3;text-decoration:underline;text-underline-offset:5px}
.guardian{position:absolute;width:54%;right:0;bottom:0;height:100%;object-fit:contain;object-position:center bottom}
.directory{padding-top:44px}
h2{font-size:20px;font-weight:650;margin-bottom:18px}
.routes,.links{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.routes a{border:1px solid var(--vp-c-divider);border-radius:14px;padding:23px 24px 26px;font-size:14px;color:var(--vp-c-text-2);background:var(--vp-c-bg-alt)}
strong{display:block;margin:12px 0 8px;font-size:22px;color:var(--vp-c-text-1);letter-spacing:-.03em}
.routes span,.links span{float:right}
.links{margin:48px auto;gap:44px}
.links a{display:block;border-bottom:1px solid var(--vp-c-divider);padding:11px 0;font-size:15px}
a:hover{color:var(--vp-c-brand-1);border-color:currentColor}
footer{display:flex;gap:16px 24px;flex-wrap:wrap;padding:18px 0 38px}footer span{margin-left:auto}
.shortcuts {display:flex;gap:14px 28px;flex-wrap:wrap;margin-top:22px}
.shortcuts a {font-size:14px;font-weight:550;color:var(--vp-c-brand-1)}
.shortcuts a:hover,.secondary:hover{text-decoration:underline;text-underline-offset:4px}
.routes a{transition:border-color .18s;background:linear-gradient(115deg,var(--vp-c-bg-alt),var(--vp-c-bg))}
.routes a:hover{border-color:var(--vp-c-brand-1)}
@media(min-width:1440px){
  .kicker{font-size:14px}
  .actions{font-size:17px;margin-top:40px}
  .btn{padding:16px 30px}
  h2{font-size:24px}
  .routes a{font-size:16px;padding:27px 30px 32px}
  .links a,.shortcuts a{font-size:16px}
}
@media(max-width:980px){
  .routes a{padding:18px 16px}
  strong{font-size:19px}
  .links{gap:22px}
  .actions{gap:18px;font-size:14px}
  .btn{gap:14px;padding:12px 16px}
  .guardian{right:-1%}
  .copy{width:50%}
}
@media(max-width:760px){
  .container{padding-inline:22px}
  .hero{background:radial-gradient(ellipse 70% 50% at 50% 87%,#0b423f,#0a2027 55%,transparent 100%),#090e16}
  .intro{flex-direction:column}
  .copy{width:100%;padding:42px 0 0;text-align:center}
  .kicker,.actions{justify-content:center}
  .kicker:before{display:none}
  h1{font-size:clamp(52px,14vw,76px);margin:14px auto}
  p{margin:auto;font-size:16px;line-height:1.6;max-width:390px;text-wrap:balance}
  .actions{margin-top:22px;gap:22px}
  .guardian{position:static;width:min(100%,396px);margin:12px auto 0;height:auto}
  .routes,.links{grid-template-columns:1fr;gap:12px}
  .links{gap:30px}
  .directory{padding-top:30px}
}
@media(max-width:360px){
  .actions{gap:12px;font-size:13px}
  .btn{padding:10px 12px;gap:10px}
}
</style>
