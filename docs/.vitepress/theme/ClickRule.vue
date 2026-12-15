<script setup>
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const t = (english, chinese) => lang.value === 'zh-CN' ? chinese : english
const material = ref('wooden_axe')
const target = ref('block')
const buttons = ref(['left'])
const duration = ref('30m')
const message = ref('')
const options = [
  ['block', 'Block', '方块'], ['entity', 'Entity', '实体'],
  ['air', 'Air', '空气'], ['', 'Any target', '全部目标']
]
const item = computed(() => material.value.trim().toLowerCase().replace(/^minecraft:/, ''))
const valid = computed(() => /^[a-z0-9_]{1,100}$/.test(item.value) && buttons.value.length > 0)
const rule = computed(() => {
  const suffix = target.value ? '-' + target.value : ''
  const ids = buttons.value.map(button => 'titanbans:' + button + '-click' + suffix + '/' + item.value)
  return [
    '  tool-misuse:',
    '    category: gameplay',
    '    reason: "' + t('Tool misuse', '违规使用工具') + '"',
    '    ladder:',
    '      1: restrict ' + duration.value + ' (actions=[' + ids.join(', ') + '])'
  ].join('\n')
})
watch(rule, () => { message.value = '' })
async function copy() {
  try {
    await navigator.clipboard.writeText(rule.value)
    message.value = t('Copied', '已复制')
  } catch {
    message.value = t('Select the rule and copy it manually.', '请选中规则手动复制。')
  }
}
</script>

<template>
  <div class="click-rule">
    <div class="fields">
      <label>{{ t('Held item ID', '手持物品 ID') }}
        <input v-model="material" spellcheck="false" placeholder="wooden_axe">
      </label>
      <label>{{ t('Click target', '点击目标') }}
        <select v-model="target">
          <option v-for="[id, en, zh] in options" :key="id" :value="id">{{ t(en, zh) }}</option>
        </select>
      </label>
      <label>{{ t('Duration', '限制时长') }}
        <select v-model="duration">
          <option v-for="value in ['15m','30m','1h','6h','1d','7d']" :key="value">{{ value }}</option>
        </select>
      </label>
    </div>
    <div class="buttons">
      <label><input v-model="buttons" type="checkbox" value="left"> {{ t('Block left-click', '禁止左键') }}</label>
      <label><input v-model="buttons" type="checkbox" value="right"> {{ t('Block right-click', '禁止右键') }}</label>
    </div>
    <template v-if="valid">
      <pre>{{ rule }}</pre>
      <button type="button" @click="copy">{{ t('Copy rule', '复制规则') }}</button>
      <span role="status">{{ message }}</span>
    </template>
    <p v-else role="alert">{{ t('Enter an item ID and select at least one button.', '请输入物品 ID，并至少选择一个按键。') }}</p>
  </div>
</template>

<style scoped>
.click-rule { padding: 18px; border: 1px solid var(--vp-c-divider); border-radius: 12px; font-size: 14px }
.fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(145px, 100%), 1fr)); gap: 12px }
.fields input, select { display: block; width: 100%; margin-top: 6px; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 7px; color: inherit }
select { appearance: auto }
.buttons { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 16px 0; accent-color: var(--vp-c-brand-3) }
.buttons label { cursor: pointer }
pre { background: var(--vp-c-bg-soft); padding: 14px; font-size: 13px; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; border-radius: 6px; margin-bottom: 14px }
button { background: var(--vp-c-brand-3); color: white; font-weight: 600; padding: 7px 15px; border-radius: 7px; margin-right: 12px }
:is(button, input, select):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px }
</style>
