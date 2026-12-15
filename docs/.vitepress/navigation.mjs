// Each row carries the route, both labels and optional children.
// Fragment links jump into reference pages without making duplicate articles.
export const sections = [
  ['开始使用', 'Getting Started',
    ['overview', '插件介绍', 'Introduction', [['overview#features', '功能索引', 'Feature Index']]],
    ['quick-start', '快速开始', 'Quick Start'],
    ['compatibility', '运行要求与兼容性', 'Compatibility'],
    ['installation', '安装指南', 'Installation', [
      ['standalone', '单服安装', 'Standalone'],
      ['velocity', 'Velocity 群组服', 'Velocity'],
      ['bungee', 'BungeeCord 群组服', 'BungeeCord']
    ]],
    ['geyser', '间歇泉与基岩版玩家', 'Geyser & Floodgate']],
  ['角色与服规', 'Staff & Rules',
    ['roles', '角色与权限', 'Staff Roles', [
      ['roles#builder', '角色生成器', 'Staff Role Builder'],
      ['roles#grant', '授予角色', 'Assign Roles'],
      ['roles#limits', '限制可用规则', 'Limit Rules'],
      ['roles#actions', '权限对照表', 'Role Actions']
    ]],
    ['rules', '处罚规则', 'Punishment Rules', [
      ['rules#defaults', '内置规则', 'Default Rules'],
      ['rules#ladder', '违规次数与时长', 'Repeat Offenses'],
      ['rules#builder', '累进处罚生成器', 'Escalation Builder'],
      ['rules#edit', '修改规则', 'Edit a Rule']
    ]],
    ['fixed-ban', '示例 · 固定封禁', 'Fixed Bans'],
    ['custom-rule', '示例 · 重复违规加重处罚', 'Escalating a Penalty']],
  ['日常管理', 'Moderation',
    ['first-case', '使用处罚菜单', 'Punishment Menu'],
    ['warnings', '警告已读确认', 'Warning Acknowledgements'],
    ['scopes', '处罚生效范围', 'Server Scopes'],
    ['restrictions', '聊天、权限与交易', 'Chat, Permissions & Trading'],
    ['ip-bans', 'IP 封禁', 'IP Bans'],
    ['shadow', '隐藏处罚', 'Shadow Punishments'],
    ['commands', '命令速查', 'Commands', [
      ['commands#help', '帮助和快捷命令', 'Help & Shortcuts'],
      ['commands#rules', '按规则处罚', 'Apply a Rule'],
      ['commands#bans', '封禁与解封', 'Bans'],
      ['commands#mutes', '禁言与解除', 'Mutes'],
      ['commands#warnings', '警告与踢出', 'Warnings & Kicks'],
      ['commands#flags', '参数与时长', 'Flags & Durations'],
      ['commands#ip', 'IP 封禁与解封', 'IP Bans'],
      ['commands#lookup', '查询与提醒', 'Lookup & Alerts'],
      ['commands#cases', '案件与备注', 'Case Commands'],
      ['commands#ladder', '累进次数', 'Rule Progression'],
      ['commands#appeals', '申诉与审批', 'Appeal Commands'],
      ['commands#admin', '管理命令', 'Administration']
    ]]],
  ['游戏行为限制', 'Gameplay Restrictions',
    ['action-restrictions', '行为限制总览', 'Action Restrictions', [
      ['action-restrictions#builder', '行为限制生成器', 'Action Rule Builder'],
      ['action-restrictions#apply', '添加到处罚菜单', 'Add to the Menu']
    ]],
    ['combat', '战斗与 PvP', 'Combat & PvP'],
    ['animals', '动物与实体', 'Animals & Entities'],
    ['items', '物品与左右键', 'Items & Interactions'],
    ['redstone', '建筑与红石', 'Building & Redstone'],
    ['containers', '箱子与交易', 'Chests & Trading'],
    ['movement', '移动与世界', 'Movement & Worlds'],
    ['writing', '告示牌与书', 'Signs & Books'],
    ['plugin-permissions', '第三方插件权限', 'Plugin Permissions'],
    ['combined', '组合与重叠限制', 'Combining Restrictions', [
      ['combined#trade', '逐级增加限制', 'Escalating Restrictions'],
      ['combined#overlap', '多条处罚同时生效', 'Overlapping Cases']
    ]]],
  ['案件与申诉', 'Cases & Appeals',
    ['cases', '查询与案件记录', 'Case History'],
    ['case-notes', '内部备注与自定义字段', 'Notes & Custom Fields'],
    ['corrections', '撤销、作废与重置', 'Revoke, Void & Reset'],
    ['recalculation', '误罚自动重算', 'Automatic Corrections'],
    ['appeals', '申诉与审批', 'Appeals']],
  ['配置', 'Configuration',
    ['configuration', '配置文件与重载', 'Files & Reloads', [['configuration#advanced', '高级设置', 'Advanced Settings']]],
    ['recipes', '服规与团队配置示例', 'Rule & Team Examples'],
    ['examples', '配置示例', 'Configuration Examples'],
    ['builder', '配置生成器', 'Configuration Builder'],
    ['databases', '数据库', 'Storage'],
    ['messaging', '消息通信', 'Messaging'],
    ['ui', '语言与界面', 'Messages & Menus', [['ui#notifications', '通知生成器', 'Notification Builder']]],
    ['placeholders', '占位符', 'Placeholders'],
    ['migration', '备份、升级与迁移', 'Backup & Migration']],
  ['帮助与支持', 'Support',
    ['questions', '常见问题', 'FAQ'],
    ['faq', '故障排查', 'Troubleshooting'],
    ['support', '获取帮助', 'Getting Help']],
  ['开发者', 'Developers',
    ['api', '接入 Java API', 'Java API'],
    ['events', '写入与事件', 'Writes & Events'],
    ['javadoc', '在线 API 参考', 'Javadoc']]
]

export function flatten(rows) {
  return rows.flatMap(row => [row, ...flatten(row[3] || [])])
}
export const articles = sections.flatMap(group => flatten(group.slice(2)))
  .filter(([slug]) => !slug.includes('#'))

export function menu(en) {
  const base = en ? '/' : '/zh/'
  const item = ([slug, zh, english, children]) => ({
    text: en ? english : zh, link: base + slug,
    ...(children && { collapsed: true, items: children.map(item) })
  })
  const sidebar = sections.map(group => ({
    text: group[+en], collapsed: ['Developers', 'Configuration', 'Gameplay Restrictions', 'Cases & Appeals'].includes(group[1]), items: group.slice(2).map(item)
  }))
  sidebar[0].items.unshift({ text: en ? 'User Guide' : '使用指南', link: base })
  const nav = ['quick-start', 'roles', 'rules', 'commands', 'support'].map(slug => {
    const row = articles.find(page => page[0] === slug)
    return { text: row[1 + Number(en)], link: base + slug }
  })
  return { sidebar, nav }
}


// Installation options and example policies are alternatives, not consecutive steps.
const readingPaths = {
  'quick-start': ['overview', 'roles'],
  'compatibility': ['overview', 'installation'],
  'installation': ['compatibility', false],
  'standalone': ['installation', 'roles'],
  'velocity': ['installation', 'roles'],
  'bungee': ['installation', 'roles'],
  'geyser': ['installation', 'roles'],
  'roles': ['quick-start', 'first-case'],
  'rules': ['roles', 'first-case'],
  'fixed-ban': ['rules', 'first-case'],
  'custom-rule': ['rules', 'first-case'],
  'first-case': ['roles', 'cases'],
  'action-restrictions': ['overview', 'combat'],
  'cases': ['first-case', 'case-notes'],
  'combined': ['plugin-permissions', 'recipes'],
  'support': ['faq', false],
  'api': [false, 'events']
}

export function guideLinks(page) {
  const zh = page.relativePath.startsWith('zh/')
  const slug = page.relativePath.split('/').pop().replace(/\.md$/, '')
  const path = readingPaths[slug]
  if (!path) return
  const link = id => id && ({
    text: articles.find(row => row[0] === id)[zh ? 1 : 2],
    link: (zh ? '/zh/' : '/') + id
  })
  page.frontmatter.prev = link(path[0])
  page.frontmatter.next = link(path[1])
}
