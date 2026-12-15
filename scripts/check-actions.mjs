import assert from 'node:assert/strict'
import { buildRule, changeOperation, newRow, quickActions, rowEntries } from '../docs/.vitepress/theme/actionRules.mjs'
import { events, notificationSnippet, roleSnippet, ladderSnippet } from '../docs/.vitepress/theme/moderation.mjs'
import { items } from '../docs/.vitepress/theme/materials.mjs'

const t = en => en
const settings = {
  id: 'animal-protection', name: 'Farm rules', reason: 'Farm: "animal protection"',
  category: 'gameplay', scope: 'server', scopeId: 'survival-1', window: '30d', appealable: false
}
const steps = [{ at: 1, duration: '30m' }, { at: 3, duration: '1d12h' }]
const quick = operation => ({ group: 'quick', operation })
const build = (rows, options = {}, ladder = steps) => buildRule({ ...settings, ...options }, rows, ladder, t)
assert.ok(build([]).error)
for (const [id] of quickActions)
  assert.deepEqual(rowEntries(quick(id), t).actions, ['titanbans:' + id])
const pair = [quick('pvp'), quick('animal-damage')]
const result = build([...pair, quick('pvp')])
assert.equal(result.count, 2)
assert.match(result.rule, /3: restrict 1d12h \(actions=\[titanbans:pvp, titanbans:animal-damage\]\)/)
assert.match(result.rule, /scope: server:survival-1/)
assert.ok(result.labels.includes(JSON.stringify(settings.reason)))
assert.ok(build(pair, { id: 'invalid_id' }).error)
assert.ok(build(pair, { window: '0d' }).error)
assert.ok(build(pair, {}, [steps[0], steps[0]]).error)
assert.ok(build(pair, {}, [{ at: 1, duration: '36526d' }]).error)
assert.ok(build([newRow('redstone')]).error)
const redstone = { ...newRow('redstone'), items: ['redstone_wire', 'repeater'] }
const animal = { ...newRow('animals'), items: ['wheat'] }
const combo = build([redstone, animal, newRow('permissions')])
assert.equal(combo.count, 4)
assert.match(combo.rule, /block-place\/redstone_wire, titanbans:block-place\/repeater, titanbans:right-click-entity\/wheat/)
assert.match(combo.rule, /nodes=\["essentials.pay"\]/)
const clicks = { ...newRow('clicks'), value: 'minecraft:wooden_axe, stick', buttons: ['left', 'right'], targets: ['air', 'block'] }
assert.equal(build([clicks]).count, 8)
assert.ok(build([{ ...clicks, buttons: [] }]).error)
assert.equal(build([{ ...clicks, value: [...items].slice(0,32).join(',') }]).count, 128)
assert.ok(build([{ ...clicks, value: [...items].slice(0,33).join(',') }]).error)
assert.equal(build([{ ...newRow('blocks'), all: true }]).count, 1)
const travel = newRow('travel')
changeOperation(travel, 'world')
travel.value = 'Skyland'
changeOperation(travel, 'elytra')
assert.equal(travel.value, '')
assert.doesNotMatch(build([travel]).rule, /Skyland/)
const food = newRow('inventory')
changeOperation(food, 'item-consume')
assert.match(build([food]).rule, /item-consume\/golden_apple/)
for (const value of ['diamond', 'not_a_material', 'air', 'cod_bucket'])
  assert.ok(build([{ ...food, value }]).error)
assert.ok(build([{ ...clicks, value: 'redstone_wire' }]).error)
assert.ok(build([{ ...newRow('blocks'), value: 'wooden_axe' }]).error)
assert.ok(build([{ ...newRow('blocks'), all: true }, { ...redstone, operation: 'block-break' }]).overlaps)
assert.ok(build([clicks, { ...clicks, targets: ['any'] }]).overlaps)
assert.ok(build([quick('pvp'), { ...newRow('combat'), operation: 'pvp-melee' }]).overlaps)
assert.ok(!build([quick('animal-damage'), quick('animal-interact')]).overlaps)
for (const [event] of events) {
  const result = notificationSnippet({ event, title: '<test&>', reason: true }, t)
  assert.ok(result.text.includes('&lt;test&amp;&gt;'))
  assert.ok(result.text.includes('audience="' + (event === 'on-deny' ? 'subject' : 'staff') + '"'))
}
const role = { id: 'patrol', include: 'chat-*', exclude: 'abuse', scopes: 'server:survival-*', exceptions: 'server:survival-2', permission: '', limit: '1d', permanent: false, protected: true }
assert.match(roleSnippet(role, t).text, /titanbans\.role\.patrol/)
assert.ok(roleSnippet({ ...role, exceptions: 'network' }, t).error)
const rule = { id: 'advertising', window: '30d', reason: 'Ads', steps: [{ at: 1, kind: 'mute', duration: '30m', channels: 'public, private', reason: "Don't spam" }] }
assert.match(ladderSnippet(rule, t).text, /Don''t spam/)
assert.ok(ladderSnippet({ ...rule, steps: [...rule.steps, ...rule.steps] }, t).error)
console.log('Verified action restrictions, roles, ladders and notifications')
