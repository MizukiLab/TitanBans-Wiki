<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { events, ladderSnippet, notificationSnippet, roleSnippet } from './moderation.mjs'

const { lang } = useData()
const t = (en, zh) => lang.value === 'zh-CN' ? zh : en
const props = defineProps({ mode: { type: String, required: true } })
const role = reactive({
  id: 'patrol', permission: '', include: 'chat-*', exclude: '', scopes: 'network',
  exceptions: '', limit: '1d', permanent: false, protected: false
})
const step = (at, kind, duration, channels = 'public') => ({ at, kind, duration, channels, reason: '' })
const rule = reactive({
  id: 'advertising', reason: t('Advertising', '发布广告'), window: '30d',
  steps: [step(1, 'warn', '30m'), step(2, 'mute', '1h'), step(3, 'mute', '1d', 'public, private'), step(4, 'ban', '7d')]
})
const notice = reactive({ event: 'on-issue', title: '', reason: true })
const eventName = computed(() => t(...events.find(([id]) => id === notice.event).slice(1)))
const result = computed(() => {
  if (props.mode === 'role') return roleSnippet(role, t)
  if (props.mode === 'ladder') return ladderSnippet(rule, t)
  return notificationSnippet({ ...notice, title: notice.title || eventName.value }, t)
})
const message = ref('')
watch(result, () => { message.value = '' })
async function copy() {
  try {
    await navigator.clipboard.writeText(result.value.text)
    message.value = t('Copied', '已复制')
  } catch {
    message.value = t('Select the snippet to copy it manually.', '请选中上方片段手动复制。')
  }
}
</script>

<template>
  <div class="moderation-builder">
    <template v-if="mode === 'role'">
      <div class="fields">
        <label>{{ t('New role ID', '新角色 ID') }}<input v-model.trim="role.id"></label>
        <label>{{ t('LuckPerms node', 'LuckPerms 权限节点') }}<input v-model.trim="role.permission" :placeholder="'titanbans.role.' + role.id"></label>
        <label>{{ t('Allowed rule IDs', '允许使用的规则') }}<input v-model="role.include"></label>
        <label>{{ t('Excluded rule IDs', '排除的规则') }}<input v-model="role.exclude" placeholder="chat-ads"></label>
        <label>{{ t('Allowed scopes', '允许的范围') }}<input v-model="role.scopes"></label>
        <label>{{ t('Excluded scopes', '排除的范围') }}<input v-model="role.exceptions" placeholder="server:hub-2"></label>
        <label>{{ t('Maximum duration', '时长上限') }}<input v-model.trim="role.limit"></label>
      </div>
      <label><input type="checkbox" v-model="role.permanent"> {{ t('Allow permanent penalties', '允许永久处罚') }}</label>
      <label><input type="checkbox" v-model="role.protected"> {{ t('Require confirmation before punishing this role', '处罚此角色的成员需要额外确认') }}</label>
      <small>{{ t('Paste under roles: in config/roles.yml. Grant the permission shown in the snippet.', '粘贴到 config/roles.yml 的 roles: 下，再授予片段中列出的权限节点。') }}</small>
    </template>
    <template v-else-if="mode === 'ladder'">
      <div class="fields">
        <label>{{ t('Rule ID', '规则 ID') }}<input v-model.trim="rule.id"></label>
        <label>{{ t('Counting window', '统计周期') }}<input v-model.trim="rule.window"></label>
        <label>{{ t('Default reason', '默认原因') }}<input v-model="rule.reason" maxlength="2048"></label>
      </div>
      <section v-for="(s,i) in rule.steps" :key="i">
        <div class="fields">
          <label>{{ t('From incident', '从第几次起') }}<input type="number" v-model.number="s.at" min="1" :disabled="!i"></label>
          <label>{{ t('Penalty', '处罚类型') }}<select v-model="s.kind">
            <option value="warn">{{ t('Warn','警告') }}</option><option value="kick">{{ t('Kick','踢出') }}</option>
            <option value="mute">{{ t('Mute','禁言') }}</option><option value="ban">{{ t('Ban','封禁') }}</option>
          </select></label>
          <label v-if="['mute','ban'].includes(s.kind)">{{ t('Duration','时长') }}<input v-model.trim="s.duration"></label>
          <label v-if="s.kind === 'mute'">{{ t('Channels','禁言频道') }}<input v-model="s.channels"></label>
          <label>{{ t('Step reason (optional)','该档原因（可选）') }}<input v-model="s.reason" maxlength="2048"></label>
        </div>
        <button v-if="i" @click="rule.steps.splice(i,1)" type="button">{{ t('Remove step','移除此档') }}</button>
      </section>
      <button type="button" @click="rule.steps.push(step(Number(rule.steps.at(-1).at)+1, 'mute','1d'))">{{ t('+ Add step','＋ 添加档位') }}</button>
      <small>{{ t('Paste under rules: in config/punishments.yml. Keep the conduct category.', '粘贴到 config/punishments.yml 的 rules: 下，保留 conduct 分类。') }}</small>
    </template>
    <template v-else>
      <div class="fields">
        <label>{{ t('Event','通知时机') }}<select v-model="notice.event" @change="notice.title = ''">
          <option v-for="[id,en,zh] in events" :key="id" :value="id">{{ t(en,zh) }}</option>
        </select></label>
        <label>{{ t('Heading','通知标题') }}<input v-model="notice.title" :placeholder="eventName"></label>
      </div>
      <label><input type="checkbox" v-model="notice.reason"> {{ t('Include the reason','显示处罚原因') }}</label>
      <small>{{ t('Replace the matching event in this profile in config/ui/notifications.xml', '在 config/ui/notifications.xml 的以下配置中替换同名事件') }} · {{ result.profile }} / {{ notice.event }}</small>
    </template>
    <div v-if="result.error" role="alert">{{ result.error }}</div>
    <template v-else>
      <pre>{{ result.text }}</pre>
      <button type="button" class="copy" @click="copy">{{ t('Copy snippet', '复制片段') }}</button>
      <span role="status">{{ message }}</span>
    </template>
  </div>
</template>

<style scoped>
.moderation-builder { padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 12px; font-size: 14px; overflow-wrap: anywhere; accent-color: var(--vp-c-brand-3) }
.fields { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(170px,100%),1fr)); gap: 10px }
label, small { display: block; margin: 6px 0; min-width: 0 }
input:not([type=checkbox]), select { display: block; background: var(--vp-c-bg); color: inherit; width: 100%; margin-top: 4px; padding: 6px 9px; border-radius: 6px; border: 1px solid var(--vp-c-divider); appearance: auto }
small { color: var(--vp-c-text-2); font-size: 13px }
button { font-weight: 600; padding: 6px 0; color: var(--vp-c-brand-1) }
section, pre { background: var(--vp-c-bg-soft); border-radius: 8px; padding: 12px; margin: 10px 0 }
pre { white-space: pre-wrap; user-select: all; overflow-wrap: anywhere; font-size: 13px; line-height: 1.6 }
.copy { background: var(--vp-c-brand-3); padding: 7px 14px; border-radius: 7px; color: white; margin-right: 10px }
[role=alert] { color: var(--vp-c-danger-1) }
:is(button,input,select):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px }
</style>
