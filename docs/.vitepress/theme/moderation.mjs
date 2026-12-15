import { validDuration } from './actionRules.mjs'

const identifier = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const list = text => [...new Set(text.trim().split(/[\s,，]+/).filter(Boolean))]
const yamlList = values => '[' + values.map(value => JSON.stringify(value)).join(', ') + ']'
const selector = value => value === '*' || /^[a-z0-9]+(?:-[a-z0-9]+)*(?:-?\*)?$/.test(value)
const scope = value => /^group:[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) || /^server:(?:\*|[a-zA-Z0-9_.-]+\*?)$/.test(value)
const quote = value => JSON.stringify(value.trim())
const xml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export function roleSnippet(role, t) {
  const include = list(role.include), exclude = list(role.exclude)
  const scopes = list(role.scopes), exceptions = list(role.exceptions)
  if (!identifier.test(role.id) || ['helper', 'moderator', 'administrator'].includes(role.id))
    return { error: t('Choose a new lowercase role ID.', '请使用未被占用的小写角色 ID。') }
  if (!include.length || ![...include, ...exclude].every(selector))
    return { error: t('Enter rule IDs or prefixes such as chat-*.', '请填写规则 ID 或 chat-* 等前缀。') }
  if (!scopes.length || !scopes.every(id => id === 'network' || scope(id)) || !exceptions.every(scope))
    return { error: t('Use network, group:survival or server:survival-*. Only the include list accepts network.', '范围可填 network、group:survival 或 server:survival-*。只有允许列表可以填 network。') }
  if (!validDuration(role.limit) && role.limit !== 'unlimited')
    return { error: t('Use 1d, 7d or unlimited.', '时长上限请填 1d、7d 或 unlimited。') }
  const permission = role.permission.trim() || 'titanbans.role.' + role.id
  if (!/^[a-z0-9_-]+(?:\.[a-z0-9_-]+)+$/.test(permission))
    return { error: t('Enter a permission such as staff.patrol.', '请填写权限节点，例如 staff.patrol。') }
  const lines = ['  ' + quote(role.id) + ':', '    permission: ' + quote(permission),
    '    protected: ' + role.protected, '    limits:', '      targets: lower-roles',
    '      max-duration: ' + role.limit, '      allow-permanent: ' + role.permanent,
    '      scopes:', '        include: ' + yamlList(scopes)]
  if (exceptions.length) lines.push('        exclude: ' + yamlList(exceptions))
  lines.push('    allowed-rules:', '      include: ' + yamlList(include))
  if (exclude.length) lines.push('      exclude: ' + yamlList(exclude))
  lines.push('    actions:', '      lookup:', '        player: true', '      punishments:', '        issue-rule: true')
  return { text: lines.join('\n'), permission }
}

export function ladderSnippet(rule, t) {
  if (!identifier.test(rule.id) || rule.id.length > 160 || !rule.reason.trim() || rule.reason.length > 2048)
    return { error: t('Enter a lowercase rule ID and a reason.', '请填写小写规则 ID 和原因。') }
  if (!validDuration(rule.window)) return { error: t('Choose a counting window such as 30d.', '统计周期请填 30d 等时长。') }
  const lines = ['  ' + quote(rule.id) + ':', '    category: conduct', '    reason: ' + quote(rule.reason),
    '    ladder-window: ' + rule.window, '    ladder:']
  let last = 0
  for (const step of rule.steps) {
    if (!Number.isInteger(step.at) || step.at <= last || step.at > 2147483647 || (!last && step.at !== 1))
      return { error: t('Counts must start at 1 and increase.', '次数从 1 开始，依次递增。') }
    last = step.at
    let value = step.kind
    if (['mute', 'ban'].includes(step.kind)) {
      if (step.duration !== 'permanent' && !validDuration(step.duration))
        return { error: t('Use a duration such as 1h or permanent.', '处罚时长请填 1h 或 permanent 等有效值。') }
      value += ' ' + step.duration
    }
    const args = []
    if (step.kind === 'mute') {
      const channels = list(step.channels)
      if (!channels.length || channels.length > 128 || !channels.every(id => /^[a-z0-9]+(?:[-:][a-z0-9]+)*$/.test(id) && id.length <= 256))
        return { error: t('Enter channels such as public, private.', '请填写频道，例如 public, private。') }
      args.push('channels=' + yamlList(channels))
    }
    if (step.reason.trim()) args.push('reason=' + quote(step.reason))
    if (args.length) value += ' (' + args.join(', ') + ')'
    lines.push('      ' + step.at + ": '" + value.replaceAll("'", "''") + "'")
  }
  return { text: lines.join('\n') }
}

export const events = [
  ['on-issue', 'Penalty issued', '执行处罚'], ['on-revoke', 'Revoked', '撤销处罚'],
  ['on-expire', 'Expired', '处罚到期'], ['on-appeal', 'Appeal submitted', '提交申诉'],
  ['on-deny', 'Action blocked', '操作被拦截']
]

export function notificationSnippet(form, t) {
  const { event, title, reason } = form
  if (!title.trim() || /[\x00-\x1f{}]/.test(title))
    return { error: t('Enter a plain heading without braces.', '请填写不含大括号的普通标题。') }
  const denial = event === 'on-deny'
  const audience = denial ? 'subject' : 'staff'
  const lines = ['        <' + event + ' audience="' + audience + '">', '            <line>',
    '                <bold>' + xml(title.trim()) + '</bold>', '                <text> </text>',
    '                <var name="case:player" />', '                <text> #</text>', '                <var name="case:code" />']
  if (reason) lines.push('                <text> — </text>', '                <var name="case:reason" />')
  lines.push('            </line>', '        </' + event + '>')
  return { text: lines.join('\n'), profile: denial ? 'default-restrict' : 'base-moderation' }
}
