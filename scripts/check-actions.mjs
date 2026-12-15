import assert from 'node:assert/strict'
import { buildRule, newRow, quickActions, rowEntries } from '../docs/.vitepress/theme/actionRules.mjs'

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
assert.ok(build([{ ...clicks, value: Array.from({ length: 33 }, (_, i) => 'id' + i).join(',') }]).error)
assert.equal(build([{ ...newRow('blocks'), all: true }]).count, 1)
console.log('Verified action rule builder selections, limits and YAML fragments')
