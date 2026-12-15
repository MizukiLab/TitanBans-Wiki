<script setup>
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { animalItems, buildRule, buttons, components, groups, newRow, operations, quickActions, supportsAll, targets } from './actionRules.mjs'

const { lang } = useData()
const t = (english, chinese) => lang.value === 'zh-CN' ? chinese : english
const rows = ref([])
const selected = ref([])
const quick = computed(() => quickActions.filter(([id]) => selected.value.includes(id)))
const combined = computed(() => [
  ...quick.value.map(([operation]) => ({ group: 'quick', operation })), ...rows.value
])
const steps = ref([{ at: 1, duration: '30m' }])
const defaults = computed(() => {
  if (combined.value.length !== 1) {
    const name = t('Gameplay restriction', '游戏行为限制')
    return { id: 'gameplay-restriction', name, reason: name }
  }
  if (quick.value.length) {
    const [id, en, zh] = quick.value[0]
    const name = t(en, zh)
    return { id: 'no-' + id, name, reason: name }
  }
  const [, , id, en, zh] = groups[rows.value[0].group]
  return { id, name: t(en, zh), reason: t(en, zh) }
})
const settings = ref({
  ...defaults.value, category: 'gameplay', scope: 'network', scopeId: '', appealable: true, window: '30d'
})
// Keep custom labels when switching the first action.
watch(defaults, (next, previous) => {
  for (const key of Object.keys(next)) {
    if (settings.value[key] === previous[key]) settings.value[key] = next[key]
  }
})
const result = computed(() => buildRule(settings.value, combined.value, steps.value, t))
const summary = computed(() => {
  const labels = quick.value.map(([, en, zh]) => t(en, zh))
  for (const row of rows.value) {
    const options = row.group === 'redstone' ? components : animalItems
    const items = row.items.map(key => options.find(([id]) => key === id)).map(([, en, zh]) => t(en, zh))
    if (row.value) items.push(row.value)
    const values = row.all ? t('all materials', '全部材质') : items.join(t(', ', '、'))
    if (row.group === 'clicks') {
      const list = (choices, keys) => choices.filter(([id]) => keys.includes(id)).map(([, en, zh]) => t(en, zh)).join(' / ')
      labels.push([values, list(buttons, row.buttons), list(targets, row.targets)].join(' · '))
    } else {
      const op = operations[row.group]?.find(([id]) => id === row.operation)
      const [, en, zh] = op || [null, ...groups[row.group]]
      labels.push([t(en, zh), values].filter(Boolean).join(' · '))
    }
  }
  return [...new Set(labels)]
})
const scopeText = computed(() => {
  const { scope, scopeId } = settings.value
  if (scope === 'network') return t('Whole server or network', '单服或全网')
  return (scope === 'server' ? t('Server ', '子服 ') : t('Group ', '分组 ')) + scopeId
})
const overlaps = computed(() => rows.value.some(row =>
  selected.value.includes(row.operation) || (row.group === 'combat' && selected.value.includes('pvp'))))
const output = ref('rule')
const feedback = ref('')
const filename = computed(() => output.value === 'rule'
  ? 'config/punishments.yml' : 'locales/network/' + t('en_US', 'zh_CN') + '.yml')
watch([result, output], () => { feedback.value = '' })
async function copy() {
  try {
    await navigator.clipboard.writeText(result.value[output.value])
    feedback.value = t('Copied', '已复制')
  } catch {
    feedback.value = t('Select the text and copy it manually.', '请选中片段手动复制。')
  }
}
function changeTarget(row, target) {
  if (target === 'any') row.targets = row.targets.includes('any') ? [] : ['any']
  else if (row.targets.includes(target)) row.targets = row.targets.filter(id => id !== target)
  else row.targets = [...row.targets.filter(id => id !== 'any'), target]
}
function addStep() {
  const previous = steps.value.at(-1)
  steps.value.push({ at: Number(previous.at) + 1, duration: steps.value.length === 1 ? '1d' : '7d' })
}
const hints = {
  redstone: ['Select the blocks players may not change. Existing circuits keep running. Right-click does not cover stepping on plates.', '选择禁止操作的元件。已有电路仍会运转，右键限制也不会阻止踩压力板。'],
  animals: ['Blocks right-clicks with these items on ANY entity. Wheat affects cows and sheep alike. You cannot filter by species or by feeding, taming or breeding.', '禁止拿所选物品右键任何实体。选小麦会同时影响牛和羊，不能只选某个物种，也无法区分喂食、驯服和繁殖。'],
  permissions: ['Requires LuckPerms. Enter the exact nodes checked by your plugin. Separate multiple nodes with commas.', '需要 LuckPerms。填写目标插件实际检查的权限，多个节点用逗号分隔。'],
}
function fieldLabel(row) {
  if (row.group === 'permissions') return t('Permission nodes', '权限节点')
  if (row.operation === 'world') return t('World name (case-sensitive)', '世界名（区分大小写）')
  if (row.group === 'blocks') return t('Block IDs', '方块 ID')
  if (row.group === 'clicks') return t('Held item IDs', '手持物品 ID')
  if (row.group === 'inventory') return t('Item IDs', '物品 ID')
  return t('More IDs (optional)', '补充 ID（可选）')
}
</script>

<template>
  <div class="click-rule">
    <strong><b>1</b>{{ t('Choose what to block', '选择禁止的操作') }}</strong>
    <small>{{ t('Select any combination. These apply regardless of the held item.', '可多选。以下限制不区分手持物品，空手也生效。') }}</small>
    <div class="quick">
      <label v-for="[id, en, zh, note, hint] in quickActions" :key="id" :class="{ active: selected.includes(id) }">
        <input v-model="selected" type="checkbox" :value="id">
        <span>{{ t(en, zh) }}<small>{{ t(note, hint) }}</small></span>
      </label>
    </div>
    <div class="subtitle">{{ t('Target a specific action', '只限制特定操作') }}</div>
    <small>{{ t('Choose a category to add a filter. Each filter blocks an additional action.', '点选分类添加一项限制。若只禁某种方块，请取消上方对应的全部方块限制。') }}</small>
    <div class="chips categories">
      <button v-for="([en, zh], id) in groups" :key="id" type="button" :data-group="id"
        @click="rows.push(newRow(id))">+ {{ t(en, zh) }}</button>
    </div>
    <section v-for="(row, i) in rows" :key="i" class="action">
      <div class="fields">
        <label>{{ t('Action group', '行为分类') }}
          <select :value="row.group" @change="rows[i] = newRow($event.target.value)">
            <option v-for="([en, zh], id) in groups" :key="id" :value="id">{{ t(en, zh) }}</option>
          </select>
        </label>
        <label v-if="operations[row.group]">{{ t('Block this action', '禁止操作') }}
          <select v-model="row.operation" @change="row.all = false">
            <option v-for="[op, en, zh] in operations[row.group]" :key="op" :value="op">{{ t(en, zh) }}</option>
          </select>
        </label>
        <label v-if="row.group === 'clicks'">{{ fieldLabel(row) }}
          <input v-model="row.value" spellcheck="false" placeholder="wooden_axe">
        </label>
      </div>
      <template v-if="row.group === 'clicks'">
        <div class="choices" v-for="[title, choices] in [[t('Button','按键'), buttons], [t('Target','目标'), targets]]" :key="title">
          <span>{{ title }}</span>
          <label v-for="[id, en, zh] in choices" :key="id">
            <input v-if="choices === buttons" v-model="row.buttons" type="checkbox" :value="id">
            <input v-else type="checkbox" :checked="row.targets.includes(id)" @change="changeTarget(row, id)">
            {{ t(en, zh) }}
          </label>
        </div>
      </template>
      <small v-if="hints[row.group]">{{ t(...hints[row.group]) }}</small>
      <div v-if="['redstone','animals'].includes(row.group)" class="chips">
        <button v-for="[id, en, zh] in row.group === 'redstone' ? components : animalItems"
          :key="id" type="button" :title="id" :aria-pressed="row.items.includes(id)"
          @click="row.items = row.items.includes(id) ? row.items.filter(key => key !== id) : [...row.items, id]">
          {{ row.items.includes(id) ? '✓ ' : '' }}{{ t(en, zh) }}
        </button>
      </div>
      <label class="check" v-if="supportsAll(row.operation) && row.group !== 'redstone'">
        <input v-model="row.all" type="checkbox">{{ t('All materials', '所有材质') }}
      </label>
      <label v-if="!row.all && (['blocks','inventory','permissions','redstone','animals'].includes(row.group) || row.operation === 'world')">
        {{ fieldLabel(row) }}
        <input v-model="row.value" spellcheck="false" :placeholder="row.group === 'redstone' ? 'birch_button' : row.group === 'animals' ? 'apple' : ''">
      </label>
      <small v-if="!row.all && ['clicks','blocks','inventory','redstone','animals'].includes(row.group)">
        {{ t('Separate multiple IDs with commas.', '多个 ID 用逗号分隔。') }}
      </small>
      <small v-if="row.operation === 'chest-withdraw'">{{ t('Players can still put items into chests.', '玩家仍可往箱子里存入物品。') }}</small>
      <small v-if="row.operation === 'world'">{{ t('Only affects arrivals from another world.', '只限制从其他世界传送进入。') }}</small>
      <button type="button" class="link" @click="rows.splice(i, 1)">{{ t('Remove action', '移除此项') }}</button>
    </section>
    <strong><b>2</b>{{ t('Set the duration', '设置限制时长') }}</strong>
    <div class="chips times" v-if="steps.length === 1">
      <button v-for="[duration, en, zh] in [['15m','15 minutes','15 分钟'],['30m','30 minutes','30 分钟'],['1h','1 hour','1 小时'],['1d','1 day','1 天'],['7d','7 days','7 天']]"
        type="button" :key="duration" :aria-pressed="steps[0].duration === duration" @click="steps[0].duration = duration">{{ t(en, zh) }}</button>
    </div>
    <div class="step" v-for="(step, i) in steps" :key="i">
      <label v-if="steps.length > 1">{{ t('From incident', '从第几次起') }}
        <input v-model.number="step.at" type="number" min="1" :disabled="!i">
      </label>
      <label>{{ steps.length > 1 ? t('Duration', '处罚时长') : t('Custom duration', '自定义时长') }}
        <input v-model.trim="step.duration" list="tb-durations" placeholder="30m">
      </label>
      <button v-if="i" type="button" class="link" @click="steps.splice(i, 1)">{{ t('Remove', '移除') }}</button>
    </div>
    <datalist id="tb-durations"><option v-for="d in ['15m','30m','1h','6h','1d','7d','30d','permanent']" :key="d" :value="d" /></datalist>
    <small>{{ t('30m = 30 minutes, 1h = 1 hour, 1d = 1 day. The last step repeats.', '30m 表示 30 分钟，1h 表示 1 小时，1d 表示 1 天。达到最后一档后沿用该档。') }}</small>
    <label v-if="steps.length > 1">{{ t('Count incidents within', '违规统计周期') }}<input v-model.trim="settings.window" placeholder="30d"></label>
    <button type="button" class="link" @click="addStep">{{ t('+ Add escalation step', '＋ 添加累进档位') }}</button>

    <strong><b>3</b>{{ t('Review the rule', '核对并复制') }}</strong>
    <div v-if="combined.length" class="review">
      <div class="subtitle">{{ scopeText }} · {{ steps.map(s => (steps.length > 1 ? t('From #', '第 ') + s.at + t(' → ', ' 次起 ') : '') + s.duration).join(' / ') }}</div>
      <div v-for="label in summary" :key="label">{{ label }}</div>
      <div v-if="overlaps" class="notice">{{ t('A broader selection also applies. Uncheck it above to restrict only the specific action.', '上方已勾选整类限制，具体选项不会缩小范围。若只想限制指定操作，请取消对应的整类勾选。') }}</div>
    </div>
    <details>
      <summary>{{ t('Rule, menu, scope and appeals', '规则、菜单、范围与申诉') }} · {{ settings.id }}</summary>
      <div class="fields">
        <label>{{ t('Rule ID', '规则 ID') }}<input v-model.trim="settings.id" maxlength="160" spellcheck="false"></label>
        <label>{{ t('Menu name', '菜单名称') }}<input v-model="settings.name"></label>
        <label>{{ t('Menu category', '菜单分类') }}
          <select v-model="settings.category">
            <option value="gameplay">{{ t('Gameplay', '游戏行为') }}</option>
            <option value="conduct">{{ t('Conduct', '行为规范') }}</option>
            <option value="economy">{{ t('Economy', '经济') }}</option>
          </select>
        </label>
      </div>
      <label>{{ t('Reason shown to players', '玩家看到的原因') }}<input v-model="settings.reason" maxlength="2048"></label>
      <div class="fields">
        <label>{{ t('Scope', '生效范围') }}
          <select v-model="settings.scope" @change="settings.scopeId = ''">
            <option value="network">{{ t('Standalone or whole network', '单服或全网') }}</option>
            <option value="group">{{ t('Server group', '子服分组') }}</option>
            <option value="server">{{ t('One backend', '指定子服') }}</option>
          </select>
        </label>
        <label v-if="settings.scope !== 'network'">{{ settings.scope === 'server' ? t('Server ID','子服 ID') : t('Group ID','分组 ID') }}
          <input v-model.trim="settings.scopeId" :placeholder="settings.scope === 'server' ? 'survival-1' : 'survival'">
        </label>
      </div>
      <label class="check"><input v-model="settings.appealable" type="checkbox">{{ t('Allow appeals', '允许申诉') }}</label>
    </details>
    <small v-if="!combined.length">{{ t('Choose at least one action above to see your rule.', '在上方选择要禁止的操作后，这里会显示配置。') }}</small>
    <div v-else-if="result.error" role="alert">{{ result.error }}</div>
    <template v-else>
      <div class="output">
        <strong>{{ t('Configuration snippets', '配置片段') }}</strong>
        <span>{{ t(result.count + (result.count === 1 ? ' entry' : ' unique entries'), '共 ' + result.count + ' 项限制') }}</span>
      </div>
      <div class="chips">
        <button type="button" :aria-pressed="output === 'rule'" @click="output = 'rule'">{{ t('1. Rule', '1. 处罚规则') }}</button>
        <button type="button" :aria-pressed="output === 'labels'" @click="output = 'labels'">{{ t('2. Menu text', '2. 菜单文案') }}</button>
      </div>
      <small>{{ filename }} · {{ t('Paste under the existing rules:', '粘贴到已有的 rules: 下') }}</small>
      <pre>{{ result[output] }}</pre>
      <button type="button" class="copy" @click="copy">{{ output === 'rule' ? t('Copy rule', '复制规则') : t('Copy menu text', '复制菜单文案') }}</button>
      <span role="status">{{ feedback }}</span>
      <small>{{ t('Preview after reloading', '重载后预览') }} · /punish River {{ settings.id }}</small>
    </template>
  </div>
</template>

<style scoped>
.click-rule { padding: clamp(12px, 2vw, 22px); border: 1px solid var(--vp-c-divider); border-radius: 14px; font-size: 14px; line-height: 1.6; overflow-wrap: anywhere; accent-color: var(--vp-c-brand-3) }
strong { display: block; font-size: 16px }
.click-rule { container-type: inline-size }
.click-rule > strong { display: flex; align-items: center; gap: 10px; margin: 16px 0 10px; font-size: 17px }
.click-rule > strong:first-child { margin-top: 0 }
strong b { display: inline-grid; place-items: center; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); border-radius: 50%; width: 26px; height: 26px; font-size: 14px }
.quick { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; margin: 12px 0 20px }
.quick label { display: flex; align-items: baseline; gap: 9px; padding: 11px; font-weight: 600; border: 1px solid var(--vp-c-divider); border-radius: 9px; cursor: pointer }
.quick input { flex: none }
.quick small { font-weight: 400; margin: 2px 0 0; line-height: 1.4 }
.quick label:hover, .categories button:hover { border-color: var(--vp-c-brand-1) }
.quick label.active { color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); border-color: currentColor }
.subtitle { font-weight: 600 }
.review { border-radius: 8px; padding: 12px 14px; margin-bottom: 10px; background: var(--vp-c-brand-soft) }
.review .subtitle { color: var(--vp-c-brand-1); margin-bottom: 4px }
.notice { font-weight: 600; margin-top: 8px }
.step:has(label:only-child) { grid-template-columns: minmax(0, 210px) }
@container (max-width: 565px) { .quick { grid-template-columns: repeat(2,minmax(0,1fr)) } }
@container (max-width: 380px) {
  .quick { gap: 6px }
  .quick label { padding: 8px 7px; gap: 6px; font-size: 13px }
  .quick small { font-size: 12px }
}
@container (max-width: 295px) { .quick { grid-template-columns: 1fr } }
.action, details { background: var(--vp-c-bg-soft); border-radius: 10px; padding: 14px; margin: 10px 0 0 }
.fields, .step { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(164px, 100%), 1fr)); gap: 10px }
.step { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr) auto; align-items: end; margin-top: 10px }
label { display: block; min-width: 0; font-weight: 500 }
input:not([type=checkbox]), select { display: block; width: 100%; min-width: 0; margin-top: 4px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 7px; padding: 7px 9px; color: var(--vp-c-text-1); height: 39px }
input:disabled { opacity: .7 }
select { appearance: auto }
.choices, .chips, .check, .output { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 10px 0 }
.choices { gap: 5px 16px }
.choices label, .check, summary { cursor: pointer }
.choices span, small, .output span { color: var(--vp-c-text-2); font-size: 13px }
small { display: block; margin: 7px 0 }
.chips button { border: 1px solid var(--vp-c-divider); padding: 5px 10px; background: var(--vp-c-bg); border-radius: 7px }
.chips button[aria-pressed=true] { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); border-color: currentColor; font-weight: 600 }
.link { color: var(--vp-c-brand-1); font-weight: 600; padding: 8px 0 }
.click-rule > .link { margin: 1px 0 12px }
button:hover { text-decoration: underline }
details { margin: 0 0 18px }
summary { font-weight: 600 }
details .fields { margin: 12px 0 }
.output { justify-content: space-between }
pre { background: var(--vp-c-bg-soft); padding: 14px; font-size: 13px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; border-radius: 8px; margin: 8px 0 12px; user-select: all }
.copy { background: var(--vp-c-brand-3); color: white; font-weight: 600; padding: 7px 15px; border-radius: 7px; margin-right: 12px }
[role=alert] { color: var(--vp-c-danger-1) }
:is(button, input, select, summary):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px }
</style>
