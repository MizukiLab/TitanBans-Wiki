// Each page uses the same slug in both languages.
export const sections = [["开始使用","Getting started",
  ["quick-start","快速开始","Quick start"],
  ["overview","选择部署模式","Choose a deployment"],
  ["compatibility","兼容性与实测版本","Compatibility"],
  ["standalone","Paper 与 Folia 单服","Standalone Paper & Folia"],
  ["velocity","Velocity 群组服","Velocity networks"],
  ["bungee","BungeeCord 群组服","BungeeCord networks"],
  ["first-case","第一次处罚","Your first case"]],
  ["配置服务器","Configuration",
  ["configuration","配置文件与重载","Files and reloads"],
  ["databases","数据库配置","Databases"],
  ["messaging","消息通信","Messaging"],
  ["roles","角色与权限","Roles and permissions"],
  ["rules","规则与累进处罚","Rules and escalation"],
  ["scopes","作用域与限制","Scopes and restrictions"],
  ["ui","语言、菜单与弹窗","Languages and dialogs"]],
  ["日常管理","Moderation",
  ["commands","命令速查","Command reference"],
  ["cases","案件与纠错","Managing cases"],
  ["appeals","玩家申诉与审批","Appeals and reviews"]],
  ["维护与开发","Operations and API",
  ["migration","备份、升级与迁移","Backup and migration"],
  ["faq","常见问题与排查","Troubleshooting"],
  ["api","Java API 接入","Java API"],
  ["events","处罚写入与事件","Writes and events"]]]

export function menu(en) {
  const base = (en ? '/' : '/zh/')
  const sidebar = sections.map(group => ({
    text: group[+en],
    items: group.slice(2).map(item => ({ text: item[1 + Number(en)], link: base + item[0] }))
  }))
  const nav = [['快速开始','Quick start','quick-start'],['命令','Commands','commands'],['常见问题','FAQ','faq'],['Java API','Java API','api']]
    .map(item => ({ text: item[+en], link: base + item[2] }))
  return { sidebar, nav }
}
