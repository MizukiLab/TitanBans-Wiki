<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { articles } from '../navigation.mjs'
import Shield from './Shield.vue'

const { lang } = useData()
const en = computed(() => lang.value === 'en-US')
function url(target) {
  const [slug, anchor] = target.split('#')
  return withBase((en.value ? '/' : '/zh/') + slug + '.html') + (anchor ? '#' + anchor : '')
}
const title = slug => articles.find(p => p[0] === slug)[en.value ? 2 : 1]
const routes = [
  ['installation', 'Install TitanBans', '安装插件', '按进服方式选择单服或群组服安装指南。', 'Choose the guide for a single server or a proxy network.'],
  ['roles', 'Assign staff roles', '分配角色', '了解各角色的权限，用 LuckPerms 给成员授权。', 'Compare staff permissions and assign roles with LuckPerms.'],
  ['first-case', 'Use the punishment menu', '使用处罚菜单', '在游戏里选择玩家和规则，核对后确认或取消。', 'Select a player and a rule, then review the penalty in game.']
]
const guideGroups = [
  { icon: 'book', en: 'Staff & Rules', zh: '角色与服规', pages: ['roles', 'rules', 'fixed-ban', 'custom-rule'] },
  { icon: 'layers', en: 'Moderation', zh: '日常管理', pages: ['first-case', 'cases', 'appeals', 'ip-bans'] },
  { icon: 'settings', en: 'Configuration', zh: '配置', pages: ['configuration', 'examples', 'ui', 'migration'] }
]
const features = [
  {
    icon: 'roles', en: 'Staff roles', zh: '管理角色',
    items: [
      ['roles#limits', '指定成员可用的规则', 'Choose who can apply each rule'],
      ['roles#targets', '保护同级与上级成员', 'Protect peers and senior staff'],
      ['recipes#teams', '让生存服团队只管生存服', 'Give staff access to Survival only'],
      ['roles#selectors', '排除特定规则或子服', 'Exclude specific rules or servers'],
      ['roles', '设置处罚时长上限', 'Set maximum penalty durations'],
      ['recipes#review', '分配独立申诉审批员', 'Assign dedicated appeal reviewers']
    ]
  },
  {
    icon: 'book', en: 'Punishment rules', zh: '处罚规则',
    items: [
      ['fixed-ban', '只允许按规则封禁一天', 'Allow a fixed one-day ban'],
      ['rules#ladder', '按近期违规次数加重处罚', 'Count repeat offenses by rule'],
      ['custom-rule', '从警告升级到禁言', 'Start with a warning, then mute'],
      ['combat#example', '从暂停 PvP 升级到封禁', 'Escalate a PvP restriction to a ban'],
      ['scopes', '按子服或分组处罚', 'Limit penalties to a server group'],
      ['commands#ladder', '查看下一档或重置次数', 'Preview the next step or reset counts']
    ]
  },
  {
    icon: 'settings', en: 'Gameplay restrictions', zh: '游戏行为限制',
    items: [
      ['writing', '限制告示牌或签署成书', 'Restrict signs and book signing'],
      ['animals', '保护动物，保留喂食', 'Prevent harm to animals'],
      ['items', '限制指定物品的左键或右键', 'Limit clicks with a specific item'],
      ['containers', '禁止从箱子里取走钻石', 'Block diamond withdrawals'],
      ['redstone', '保护红石线路', 'Protect redstone circuits'],
      ['movement', '限制传送和进入指定世界', 'Limit travel and world access']
    ]
  },
  {
    icon: 'layers', en: 'Permission restrictions', zh: '权限限制',
    items: [
      ['plugin-permissions', '暂停排位，保留休闲对局', 'Suspend ranked play only'],
      ['restrictions#permissions', '暂停付款，保留收款', 'Pause outgoing payments'],
      ['combined#trade', '同时暂停交易与拍卖上架', 'Restrict trades and auction listings'],
      ['combined#overlap', '了解多条限制如何同时生效', 'Handle overlapping restrictions']
    ]
  },
  {
    icon: 'first-case', en: 'Moderation tools', zh: '管理工具',
    items: [
      ['cases', '用原生对话框查找玩家', 'Look up players in a Java dialog'],
      ['restrictions#channels', '按频道禁言', 'Mute selected channels'],
      ['shadow', '隐式禁言与隐藏处罚', 'Use shadow mutes and bans'],
      ['warnings', '查看警告确认时间', 'Check warning acknowledgements']
    ]
  },
  {
    icon: 'review', en: 'Cases and appeals', zh: '案件与申诉',
    items: [
      ['case-notes', '添加内部备注或工单号', 'Add a private note or ticket ID'],
      ['corrections', '区分提前解除与作废误罚', 'Decide whether to revoke or void'],
      ['recalculation', '查看误罚如何影响后续案件', 'See which penalties change after a void'],
      ['appeals', '在游戏内审批，避免重复处理', 'Review appeals without conflicting edits']
    ]
  }
]
const icons = {
  review: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
  installation: 'M12 2 3 7v10l9 5 9-5V7L12 2Zm0 10 9-5M3 7l9 5v10M7.5 4.5l9 5',
  roles: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7.7M22 21v-2a4 4 0 0 0-3-3.87',
  'first-case': 'm3 6 2 2 4-4m-6 9 2 2 4-4m-6 9 2 2 4-4M13 6h8m-8 7h8m-8 7h8',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14',
  layers: 'M12 2 2 7l10 5 10-5L12 2ZM2 12l10 5 10-5M2 17l10 5 10-5',
  settings: 'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'
}
</script>

<template>
  <main class="home" id="main-content">
    <header>
      <div class="intro">
        <div class="kicker">
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path :d="icons.book"/></svg>
          {{ en ? 'Minecraft Moderation Guide' : 'Minecraft 服务器管理手册' }}
        </div>
        <h1>Titan<span>Bans</span></h1>
        <p>{{ en ? 'TitanBans helps staff moderate Minecraft servers and networks. Choose which rules each role can use and how penalties change for repeat offenses. Staff can pause PvP, trading or item use while the player stays in game.' : 'TitanBans 是一款适用于 Minecraft 单服和群组服的管理插件。你可以指定每个角色能执行哪些服规，设置重复违规时如何加重处罚。管理成员还可以单独限制 PvP、交易或物品使用，让玩家继续参与其他活动。' }}</p>
        <div class="actions">
          <a class="btn" :href="url('quick-start')">{{ en ? 'Quick start' : '快速开始' }} <span aria-hidden="true">→</span></a>
          <a class="secondary" :href="url('overview')">{{ en ? 'How it works' : '查看处罚示例' }}</a>
        </div>
      </div>
      <Shield />
    </header>

    <h2>{{ en ? 'Getting started' : '第一次使用' }}</h2>
    <div class="routes">
      <a v-for="([slug, name, label, zh, english], i) in routes" :key="slug" :class="slug" :href="url(slug)">
        <div class="type">
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path :d="icons[slug]"/></svg>
          {{ en ? 'Step ' + (i + 1) : '第 ' + (i + 1) + ' 步' }}
          <span class="arrow" aria-hidden="true">→</span>
        </div>
        <strong>{{ en ? name : label }}</strong>
        {{ en ? english : zh }}
      </a>
    </div>

    <nav class="shortcuts" :aria-label="en ? 'Common tasks' : '常用任务'">
      <a v-for="slug in ['commands', 'action-restrictions', 'recipes', 'geyser', 'compatibility']" :key="slug" :href="url(slug)">{{ title(slug) }} <span aria-hidden="true">→</span></a>
    </nav>
    <div class="links">
      <section v-for="group in guideGroups" :key="group.icon">
        <h2>
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path :d="icons[group.icon]"/></svg>
          {{ en ? group.en : group.zh }}
        </h2>
        <a v-for="slug in group.pages" :key="slug" :href="url(slug)">{{ title(slug) }} <span class="arrow" aria-hidden="true">→</span></a>
      </section>
    </div>
    <section class="features" aria-labelledby="core">
      <h2 id="core">{{ en ? 'Core features' : '核心功能' }}</h2>
      <div class="links">
        <section v-for="group in features" :key="group.icon">
          <h3>
            <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path :d="icons[group.icon]"/></svg>
            {{ en ? group.en : group.zh }}
          </h3>
          <a v-for="[target, zh, english] in group.items" :key="target" :href="url(target)">
            {{ en ? english : zh }} <span class="arrow" aria-hidden="true">→</span>
          </a>
        </section>
      </div>
    </section>
    <footer>
      <a :href="url('support')">{{ title('support') }}</a>
      <a :href="url('api')">{{ en ? 'Developers' : '开发者' }}</a>
      <span>MizukiLab</span>
    </footer>
  </main>
</template>

<style scoped>
.home {
  --ink: #222128;
  --accent: #e75c12;
  --muted: #5e5d66;
  --line: #e9e5e2;
  max-width: clamp(1160px, 75vw, 1640px);
  margin: auto;
  padding: 0 clamp(32px, 3.4vw, 72px);
  color: var(--ink);
  container-type: inline-size;
}
.dark .home {
  --ink: #fffaf6;
  --accent: #ff974d;
  --muted: #c7c2c0;
  --line: #403b3a;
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
  width: min(33%, 380px);
  margin-right: 4%;
  flex-shrink: 0;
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
.kicker, .type, h2, h3, .actions, .actions a, .shortcuts, footer {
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
h1 span { color: var(--accent) }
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
  box-shadow: 0 2px 3px #401e0008;
}
.btn { color: white; background: var(--vp-c-brand-3); border: 1px solid #af3b07 }
.btn span { font-size: 18px }
.btn:hover { background: #a83507 }
.secondary { border: 1px solid var(--line) }
.secondary:hover { background: var(--vp-c-brand-soft) }
h2, h3 { font-size: 21px; font-weight: 670; line-height: 1.4; letter-spacing: -.03em; margin-bottom: 16px }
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
  box-shadow: 0 3px 6px #31170204, 0 1px 2px #31170208;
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
.roles .icon { background: #629cff22; color: #387fd8 }
.first-case .icon { background: #9867fd20; color: #8357d8 }
.dark .roles .icon { color: #8dbfff }
.dark .first-case .icon { color: #bf9fff }
strong { display: block; margin: 14px 0 4px; font-size: 20px; font-weight: 650; color: var(--ink); letter-spacing: -.03em }
.arrow { margin-left: auto; font-size: 18px; font-weight: 400; color: var(--muted); opacity: .7 }
.routes a:hover { border-color: var(--accent); box-shadow: 0 5px 16px #eb5a1017 }
a:hover .arrow { opacity: 1; color: var(--accent) }
a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px }
.shortcuts { flex-wrap: wrap; gap: 8px 24px; margin: 18px 0 36px }
.shortcuts a, footer a { font-size: 14px; font-weight: 550; color: var(--vp-c-brand-1) }
.shortcuts a:hover, footer a:hover { text-decoration: underline; text-underline-offset: 4px }
.links { gap: clamp(20px, 3.5cqw, 56px) }
.features { margin-top: 32px; padding-top: 28px; border-top: 1px solid var(--line) }
#core { margin-bottom: 22px }
.links h2, .links h3 { font-size: 18px; margin-bottom: 10px }
.links .icon { flex-shrink: 0; color: var(--accent) }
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
  .emblem { width: 31% }
  .type { letter-spacing: .04em; gap: 7px }
  .type .icon { width: 31px; height: 31px; padding: 6px }
  strong { font-size: 18px }
}
@container (max-width: 620px) {
  header { padding: 32px 0 27px; margin-bottom: 24px }
  .kicker { font-size: clamp(9px, 2.8cqw, 12px); letter-spacing: .06em; gap: 6px }
  .emblem { position: absolute; right: -2%; top: 15px; width: min(34%, 138px); margin: 0 }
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
