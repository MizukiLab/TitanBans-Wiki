import { blocks, items, consumables } from './materials.mjs'

// The first entry is the default when the user switches a row to a different group.
export const groups = {
  clicks: ['Item clicks', '物品左右键', 'tool-misuse', 'Tool misuse', '违规使用工具'],
  redstone: ['Redstone', '红石元件', 'redstone-misuse', 'Redstone misuse', '违规操作红石'],
  animals: ['Items on entities', '用物品右键实体', 'entity-misuse', 'Improper use of items on entities', '违规对实体使用物品'],
  blocks: ['Blocks', '方块操作', 'build-damage', 'Unauthorized building changes', '违规改动建筑'],
  inventory: ['Items & chests', '物品与箱子', 'item-misuse', 'Item misuse', '违规使用物品'],
  combat: ['Player combat', '玩家战斗', 'unfair-combat', 'Unauthorized PvP', '违规攻击玩家'],
  travel: ['Movement & worlds', '移动与世界', 'travel-misuse', 'Unauthorized travel', '违规进入受限区域'],
  text: ['Signs & books', '告示牌与书', 'writing-abuse', 'Inappropriate writing', '违规发布文字'],
  permissions: ['Plugin permissions', '插件权限', 'permission-misuse', 'Misuse of plugin features', '违规使用插件功能']
}

export const quickActions = [
  ['pvp', 'PvP damage', '禁止 PvP', 'Damage to other players', '禁止伤害其他玩家'],
  ['animal-damage', 'Harming animals', '禁止伤害动物', 'Pets, livestock and aquatic animals', '包括宠物、牲畜和水生动物'],
  ['animal-interact', 'Animal interactions', '禁止与动物交互', 'Right-clicks, even empty-handed', '包括空手右键，不影响攻击'],
  ['block-break', 'Breaking blocks', '禁止破坏方块', 'All block types', '所有方块，仍可放置'],
  ['block-place', 'Placing blocks', '禁止放置方块', 'All block types', '所有方块，仍可破坏'],
  ['chest-withdraw', 'Chest withdrawals', '禁止从箱子取物', 'Deposits still work', '所有物品，仍可存入'],
  ['item-pickup', 'Picking up items', '禁止拾取物品', 'All dropped items', '地上的所有掉落物'],
  ['item-drop', 'Dropping items', '禁止丢弃物品', 'Voluntary drops only', '仅限主动丢弃'],
  ['villager-trade', 'Villager trades', '禁止村民交易', 'Includes wandering traders', '包括流浪商人']
]

export const buttons = [['left', 'Left click', '左键'], ['right', 'Right click', '右键']]
export const targets = [
  ['block', 'Blocks', '方块'], ['entity', 'Entities', '实体'],
  ['air', 'Air', '空气'], ['any', 'Any target', '全部目标']
]
const building = [
  ['block-place', 'Place', '放置'], ['block-break', 'Break', '破坏'],
  ['block-interact', 'Right-click', '右键操作']
]
export const operations = {
  blocks: building, redstone: building,
  inventory: [
    ['item-pickup', 'Pick up', '拾取'], ['item-drop', 'Drop', '丢弃'],
    ['chest-withdraw', 'Take from chests', '从箱子取出'], ['item-consume', 'Eat or drink', '吃下或喝下']
  ],
  combat: [
    ['pvp', 'All PvP damage', '对玩家造成伤害'], ['pvp-melee', 'Melee only', '仅近战'],
    ['pvp-projectile', 'Projectiles only', '仅弹射物']
  ],
  travel: [
    ['ender-pearl', 'Use ender pearls', '使用末影珍珠'], ['elytra', 'Start gliding', '开始滑翔'],
    ['enter-nether', 'Enter the Nether', '进入下界'], ['enter-end', 'Enter the End', '进入末地'],
    ['world', 'Enter a named world', '进入指定世界']
  ],
  text: [
    ['sign-write', 'Edit signs', '修改告示牌'], ['book-write', 'Edit or sign books', '编辑或签署书'],
    ['book-sign', 'Sign books only', '仅签署书']
  ]
}

// A placed block has a different key from its inventory item in some cases.
export const components = [
  ['repeater', 'Repeater', '中继器'], ['comparator', 'Comparator', '比较器'],
  ['redstone_wire', 'Redstone wire', '红石线'], ['lever', 'Lever', '拉杆'],
  ['stone_button', 'Stone button', '石质按钮'], ['oak_button', 'Oak button', '橡木按钮'],
  ['daylight_detector', 'Daylight detector', '阳光探测器'], ['note_block', 'Note block', '音符盒'],
  ['piston', 'Piston', '活塞'], ['sticky_piston', 'Sticky piston', '黏性活塞'],
  ['observer', 'Observer', '侦测器'], ['redstone_block', 'Redstone block', '红石块'],
  ['redstone_torch', 'Standing torch', '落地红石火把'], ['redstone_wall_torch', 'Wall torch', '墙上的红石火把'],
  ['hopper', 'Hopper', '漏斗'], ['dispenser', 'Dispenser', '发射器'], ['dropper', 'Dropper', '投掷器'],
  ['crafter', 'Crafter', '合成器'], ['tripwire_hook', 'Tripwire hook', '绊线钩'],
  ['stone_pressure_plate', 'Stone pressure plate', '石质压力板'], ['target', 'Target block', '标靶']
]
export const animalItems = [
  ['wheat', 'Wheat', '小麦'], ['carrot', 'Carrot', '胡萝卜'], ['wheat_seeds', 'Wheat seeds', '小麦种子'],
  ['bone', 'Bone', '骨头'], ['cod', 'Raw cod', '生鳕鱼'], ['salmon', 'Raw salmon', '生鲑鱼'],
  ['shears', 'Shears', '剪刀'], ['lead', 'Lead', '拴绳'], ['name_tag', 'Name tag', '命名牌'],
  ['bucket', 'Empty bucket', '空桶'], ['saddle', 'Saddle', '鞍']
]
const examples = {
  clicks: 'wooden_axe', blocks: 'diamond_ore', inventory: 'diamond',
  permissions: 'essentials.pay'
}
export function changeOperation(row, next) {
  if (row.group === 'travel') row.value = next === 'world' ? 'event' : ''
  if (next === 'item-consume' && row.value === examples.inventory) row.value = 'golden_apple'
  row.operation = next
  row.all = false
}
export function newRow(group) {
  return {
    group, operation: group === 'blocks' ? 'block-break' : operations[group]?.[0][0],
    items: [],
    value: examples[group] ?? '', all: false, buttons: ['left'], targets: ['block']
  }
}

export const supportsAll = operation =>
  ['block-place', 'block-break', 'item-pickup', 'item-drop', 'chest-withdraw'].includes(operation)

export function rowEntries(row, t) {
  const { group, operation, value } = row
  const native = id => 'titanbans:' + id
  if (group === 'quick') return { actions: [native(operation)] }
  if (group === 'permissions') {
    const nodes = value.trim().split(/[\s,，]+/u)
    if (!nodes.every(node => /^(?:\*|[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*(?:\.\*)?)$/.test(node) && node.length <= 256))
      return { error: t('Enter permission nodes such as essentials.pay.', '请填写权限节点，例如 essentials.pay。') }
    return { nodes }
  }
  if (operation === 'world') {
    const name = value.trim()
    if (!/^[\p{L}\p{N}_. -]+$/u.test(name) || native('world/' + name).length > 256)
      return { error: t('Enter a world name, preserving case.', '请填写世界名，注意大小写。') }
    return { actions: [native('world/' + name)] }
  }
  if (['combat', 'travel', 'text'].includes(group)
      || (row.all && supportsAll(operation) && group !== 'redstone'))
    return { actions: [native(operation)] }

  const materials = [...row.items, ...value.trim().toLowerCase().split(/[\s,，]+/u)
    .filter(Boolean).map(id => id.replace(/^minecraft:/, ''))]
  if (!materials.length || !materials.every(id => /^[a-z0-9_]{1,100}$/.test(id) && !['air','cave_air','void_air'].includes(id)))
    return { error: t('Choose a material or enter a Minecraft ID.', '请选择材质或输入原版 ID。') }
  if (['redstone', 'blocks'].includes(group) && materials.includes('redstone'))
    return { error: t('Use redstone_wire for placed dust.', '地上的红石粉请填 redstone_wire。') }
  const block = group === 'redstone' || group === 'blocks'
  const invalid = materials.find(id => !(block ? blocks : items).has(id))
  if (invalid) return { error: block ? t('Unknown block ID · ', '未知方块 ID · ') + invalid
    : t('Unknown item ID · ', '未知物品 ID · ') + invalid }
  if (operation === 'item-consume') {
    const inedible = materials.find(id => !consumables.has(id))
    if (inedible) return { error: t('Choose vanilla food or drink instead of ', '请填写原版食物或饮品，无法食用 ') + inedible }
  }
  if (group === 'clicks') {
    if (!row.buttons.length || !row.targets.length)
      return { error: t('Select a button and a target.', '至少选择一个按键和一个目标。') }
    const suffixes = row.targets.includes('any') ? [''] : row.targets.map(target => '-' + target)
    return { actions: row.buttons.flatMap(button => suffixes.flatMap(suffix =>
      materials.map(id => native(button + '-click' + suffix + '/' + id)))) }
  }
  const prefix = group === 'animals' ? 'right-click-entity' : operation
  return { actions: materials.map(id => native(prefix + '/' + id)) }
}

function covered(id, actions) {
  const [base, item] = id.split('/')
  if (item && actions.has(base)) return true
  if (item && /-click-(air|block|entity)$/.test(base))
    return actions.has(base.replace(/-(air|block|entity)$/, '') + '/' + item)
  if (base === 'titanbans:pvp-melee' || base === 'titanbans:pvp-projectile') return actions.has('titanbans:pvp')
  return base === 'titanbans:book-sign' && actions.has('titanbans:book-write')
}

export const units = { ms: 1, s: 1000, m: 60000, h: 3600000, d: 86400000, w: 604800000 }
export function validDuration(value) {
  if (!/^(?:[1-9]\d*(?:ms|[smhdw]))+$/.test(value)) return false
  let total = 0
  for (const [, amount, unit] of value.matchAll(/(\d+)(ms|[smhdw])/g)) total += Number(amount) * units[unit]
  return total <= 36525 * units.d
}

const quote = value => JSON.stringify(value.trim()).replace(/[\u0085\u2028\u2029]/g, c =>
  '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function buildRule(settings, rows, steps, t) {
  const { id, name, reason, category, scope, scopeId, window, appealable } = settings
  if (!idPattern.test(id) || id.length > 160)
    return { error: t('Use lowercase letters or digits separated by single hyphens for the rule ID.', '规则 ID 请用小写字母或数字，单词之间用一个短横线。') }
  if (!name.trim() || !reason.trim() || reason.length > 2048)
    return { error: t('Enter a menu name and a reason of up to 2048 characters.', '请填写菜单名称与原因，原因最长 2048 字。') }
  if (scope !== 'network' && (!idPattern.test(scopeId) || scopeId.length > 192))
    return { error: t('Enter the group or server ID, such as survival-1.', '请填写分组或子服 ID，例如 survival-1。') }
  if (steps.length > 1 && !validDuration(window))
    return { error: t('Enter a positive counting window such as 30d.', '请填写有效的统计周期，例如 30d。') }

  const actions = new Set()
  const nodes = new Set()
  for (const row of rows) {
    const entries = rowEntries(row, t)
    if (entries.error) return { error: entries.error }
    entries.actions?.forEach(action => actions.add(action))
    entries.nodes?.forEach(node => nodes.add(node))
  }
  const overlaps = [...actions].some(id => covered(id, actions))
  const count = actions.size + nodes.size
  if (!count || count > 128)
    return { error: t('Choose between 1 and 128 actions and permissions combined.', '行为与权限合计应为 1 至 128 项。') }

  const args = []
  if (actions.size) args.push('actions=[' + [...actions].join(', ') + ']')
  if (nodes.size) args.push('nodes=[' + [...nodes].map(quote).join(', ') + ']')
  const ladder = []
  let last = 0
  for (const { at, duration } of steps) {
    if (!Number.isInteger(at) || at <= last || at > 2147483647 || (!last && at !== 1))
      return { error: t('Start at 1 and increase each incident count.', '从第 1 次开始，每一档的次数必须比上一档大。') }
    if (duration !== 'permanent' && !validDuration(duration))
      return { error: t('Use a duration such as 1h30m, 7d or permanent.', '时长请填 1h30m、7d 或 permanent 等有效值。') }
    ladder.push('      ' + at + ': restrict ' + duration + ' (' + args.join(', ') + ')')
    last = at
  }
  // Quoted keys also preserve numeric IDs and YAML keywords such as "on".
  const key = '  ' + quote(id) + ':'
  const rule = [key, '    category: ' + category, '    reason: ' + quote(reason),
    '    scope: ' + (scope === 'network' ? scope : scope + ':' + scopeId),
    '    appealable: ' + appealable]
  if (steps.length > 1) rule.push('    ladder-window: ' + window)
  rule.push('    ladder:', ...ladder)
  return { count, overlaps, rule: rule.join('\n'),
    labels: [key, '    name: ' + quote(name), '    reason: ' + quote(reason)].join('\n') }
}
