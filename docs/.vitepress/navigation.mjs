// Each row carries the route, both labels and optional children.
// Fragment links jump into reference pages without making duplicate articles.
export const sections = [
  ['开始使用', 'Getting Started',
    ['overview', '插件介绍', 'Introduction'],
    ['quick-start', '快速开始', 'Quick Start'],
    ['compatibility', '运行要求与兼容性', 'Compatibility'],
    ['installation', '安装指南', 'Installation', [
      ['standalone', 'Paper 与 Folia 单服', 'Paper & Folia'],
      ['velocity', 'Velocity 群组服', 'Velocity'],
      ['bungee', 'BungeeCord 群组服', 'BungeeCord']
    ]],
    ['geyser', '间歇泉与基岩版玩家', 'Geyser & Floodgate']],
  ['日常管理', 'Usage',
    ['first-case', '处罚菜单', 'Punishment Menu'],
    ['commands', '命令速查', 'Commands', [
      ['commands#bans', '封禁与解封', 'Bans'],
      ['commands#mutes', '禁言与解除', 'Mutes'],
      ['commands#warnings', '警告与踢出', 'Warnings & Kicks'],
      ['commands#flags', '参数与时长', 'Flags & Durations'],
      ['commands#admin', '管理命令', 'Administration']
    ]],
    ['roles', '角色与权限', 'Permissions', [
      ['roles#grant', '授予角色', 'Assign Roles'],
      ['roles#actions', '权限对照表', 'Role Actions']
    ]],
    ['cases', '历史记录与纠错', 'History & Cases'],
    ['appeals', '申诉与审批', 'Appeals']],
  ['功能详解', 'Features',
    ['rules', '处罚规则', 'Punishment Rules', [
      ['custom-rule', '添加规则', 'Create a Rule']
    ]],
    ['ip-bans', 'IP 封禁', 'IP Bans'],
    ['shadow', '隐藏处罚', 'Shadow Punishments'],
    ['scopes', '处罚作用域', 'Server Scopes'],
    ['restrictions', '聊天与交易限制', 'Restrictions']],
  ['配置', 'Configuration',
    ['examples', '配置示例', 'Configuration Examples'],
    ['builder', '配置生成器', 'Configuration Builder'],
    ['configuration', '配置文件与重载', 'Files & Reloads'],
    ['databases', '数据库', 'Storage'],
    ['messaging', '消息通信', 'Messaging'],
    ['ui', '语言与界面', 'Messages & Menus'],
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
    text: group[+en], collapsed: ['Developers', 'Configuration'].includes(group[1]), items: group.slice(2).map(item)
  }))
  sidebar[0].items.unshift({ text: en ? 'User Guide' : '使用指南', link: base })
  const nav = ['quick-start', 'commands', 'roles', 'questions', 'support'].map(slug => {
    const row = articles.find(page => page[0] === slug)
    return { text: row[1 + Number(en)], link: base + slug }
  })
  return { sidebar, nav }
}
