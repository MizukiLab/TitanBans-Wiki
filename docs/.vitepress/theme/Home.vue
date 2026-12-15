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
  ['installation', 'Install TitanBans', '安装插件', '按进服方式选择单服或群组服安装指南。', 'Choose the guide for a single server or a proxy network.'],
  ['roles', 'Assign staff roles', '分配角色', '了解各角色的权限，用 LuckPerms 给成员授权。', 'Compare staff permissions and assign roles with LuckPerms.'],
  ['first-case', 'Use the punishment menu', '使用处罚菜单', '在游戏里选择玩家和规则，核对后确认或取消。', 'Select a player and a rule, then review the penalty in game.']
]
const features = [
  {
    slug: 'fixed-ban', icon: 'book',
    en: ['Fixed penalties in the menu', 'Let patrol staff issue a one-day ban for advertising. They can apply that rule without access to the general ban command.'],
    zh: ['按服规执行固定处罚', '巡查员在菜单里选择「发布服务器广告」，就能按规定封禁 1 天。你可以只授权这一条规则，不开放自由封禁权限。']
  },
  {
    slug: 'rules', icon: 'steps',
    en: ['Escalation for repeat offenses', 'Start with a warning, then mute for an hour, then ban for a week. Each rule tracks repeat offenses separately within the time window you set.'],
    zh: ['重复违规逐级加重', '可以设为首次警告、再犯禁言 1 小时、第三次封禁 7 天。每条规则单独计数，刷屏记录不会加重作弊处罚。']
  },
  {
    slug: 'roles', icon: 'roles',
    en: ['Staff roles and rank protection', 'Limit who staff can punish and for how long. By default, moderators can act on helpers, but cannot punish peers or administrators.'],
    zh: ['管理层级保护', '按角色限定处罚对象和最长时限。默认情况下，版主可以处罚协管，不能处罚其他版主或管理员。']
  },
  {
    slug: 'scopes', icon: 'layers',
    en: ['Separate teams for each server', 'Give the Survival team authority over its own servers. A player banned from Survival can still join the lobby.'],
    zh: ['按子服划分管理权限', '让生存服团队只管理自己负责的几台子服。玩家在生存服被封禁后，仍可进入大厅或其他开放的子服。']
  },
  {
    slug: 'action-restrictions', icon: 'settings',
    en: ['Suspend a single activity', 'When a plugin checks ranked and casual access separately, you can pause ranked play alone. A payment restriction can expire on its own schedule.'],
    zh: ['单独限制一项操作', '如果小游戏插件分别检查排位和休闲权限，就能只暂停排位。付款限制可以另设时长，两项处罚各自到期。']
  },
  {
    slug: 'shadow', icon: 'chat',
    en: ['Channel and shadow mutes', 'Mute public chat while keeping private messages open. With a shadow mute, only the sender sees their messages in the affected channel.'],
    zh: ['分频道禁言与隐式禁言', '可以只禁公共聊天，保留私聊。开启隐式禁言后，玩家在受限频道里发出的消息只有自己看得到。']
  },
  {
    slug: 'cases', icon: 'undo',
    en: ['Automatic corrections', 'Void a duplicate spam case and TitanBans recalculates later penalties. A six-hour mute can drop to 30 minutes, counted from the original start time.'],
    zh: ['误罚作废，后续处罚自动重算', '同一次刷屏被记了两次？作废重复案件后，后续 6 小时的禁言可能降为 30 分钟，仍从原处罚时间算起。']
  },
  {
    slug: 'appeals', icon: 'review',
    en: ['Appeals in Minecraft', 'Review the case and reply in a Java dialog. If another reviewer decides first, your open dialog cannot overwrite their decision.'],
    zh: ['游戏内申诉与审批', '在 Java 版原生对话框里查看申诉、核对原处罚并回复。若另一位版主已处理，旧窗口里的决定无法覆盖新结果。']
  }
]
const icons = {
  steps: 'M3 19h6v-5h6V9h6V4M13 4h8',
  chat: 'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-6 4V6a2 2 0 0 1 2-2ZM7 9h10M7 13h6',
  undo: 'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2',
  review: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
  installation: 'M12 2 3 7v10l9 5 9-5V7L12 2Zm0 10 9-5M3 7l9 5v10M7.5 4.5l9 5',
  roles: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7.7M22 21v-2a4 4 0 0 0-3-3.87',
  'first-case': 'm3 6 2 2 4-4m-6 9 2 2 4-4m-6 9 2 2 4-4M13 6h8m-8 7h8m-8 7h8',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14',
  layers: 'M12 2 2 7l10 5 10-5L12 2ZM2 12l10 5 10-5M2 17l10 5 10-5',
  settings: 'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'
}
const groups = ['book', 'review', 'layers', 'settings']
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
        <p>{{ en ? 'TitanBans brings your Minecraft server rules into the punishment menu. You decide which rules each staff role can use. Staff select a violation and see the penalty for that player before they confirm.' : 'TitanBans 把 Minecraft 服务器的服规做成了游戏内的处罚菜单。服主决定每个角色可以执行哪些规则。管理成员选中违规行为，就能看到这名玩家本次应受的处罚，核对后再确认。' }}</p>
        <div class="actions">
          <a class="btn" :href="url('quick-start')">{{ en ? 'Quick start' : '快速开始' }} <span aria-hidden="true">→</span></a>
          <a class="secondary" :href="url('overview')">{{ en ? 'How it works' : '查看处罚示例' }}</a>
        </div>
      </div>
      <Shield />
    </header>

    <section aria-labelledby="core">
      <h2 id="core">{{ en ? 'Core features' : '核心功能' }}</h2>
      <div class="features">
        <a v-for="feature in features" :key="feature.slug" :href="url(feature.slug)">
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path :d="icons[feature.icon]"/></svg>
          <h3>{{ feature[en ? 'en' : 'zh'][0] }} <span aria-hidden="true">→</span></h3>
          <p>{{ feature[en ? 'en' : 'zh'][1] }}</p>
        </a>
      </div>
      <p class="ack">
        <a :href="url('warnings')">{{ en ? 'Warning acknowledgements' : '警告已读确认' }}</a>{{ en ? ' record when players confirm. Java players can use a dialog and ' : '会记录玩家点击确认的时间。Java 版玩家可以用原生对话框，' }}<a :href="url('geyser')">{{ en ? 'Bedrock players' : '基岩版玩家' }}</a>{{ en ? ' can use a form. Unconfirmed warnings return on the next login.' : '可以用表单。未确认的警告会在下次登录时再次显示。' }}
      </p>
    </section>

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
      <a v-for="slug in ['rules', 'commands', 'examples', 'geyser', 'compatibility']" :key="slug" :href="url(slug)">{{ title(slug) }} <span aria-hidden="true">→</span></a>
    </nav>
    <div class="links">
      <section v-for="(group, i) in sections.slice(1, 5)" :key="group[0]">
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
  box-shadow: 0 2px 3px #401e0008;
}
.btn { color: white; background: var(--vp-c-brand-3); border: 1px solid #af3b07 }
.btn span { font-size: 18px }
.btn:hover { background: #a83507 }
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
.links { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(20px, 3.5cqw, 56px) }
.features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px clamp(24px, 4cqw, 60px);
  margin: 22px 0;
}
.features a { position: relative; padding-left: 32px }
.features .icon { position: absolute; top: 2px; left: 0; color: var(--accent) }
.features h3 { font-size: 17px; font-weight: 650; line-height: 1.4; margin-bottom: 5px; text-wrap: balance }
.features h3 span { font-weight: 400; color: var(--vp-c-brand-1) }
.features a:hover h3, .ack a { color: var(--vp-c-brand-1) }
.features p, .ack { max-width: none; font-size: 15px; line-height: 1.6 }
.ack { margin: 0 0 32px; padding: 12px 16px; border-radius: 10px; background: var(--vp-c-brand-soft) }
.ack a { font-weight: 600 }
.ack a:hover { text-decoration: underline }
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
  .routes, .links, .features { grid-template-columns: 1fr }
  .features { gap: 18px }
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
