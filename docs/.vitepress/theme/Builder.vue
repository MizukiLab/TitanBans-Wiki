<script setup>
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { settings } from './settings.mjs'
const { lang } = useData()
const t = (en, zh) => lang.value === 'zh-CN' ? zh : en
const platform = ref('single')
const store = ref('sqlite')
const transport = ref('plugin-message')
const network = computed(() => platform.value !== 'single')
const config = computed(() => settings(platform.value, store.value, transport.value))
const result = ref('')
watch(config, () => { result.value = '' })
async function copy(name, text) {
  try {
    await navigator.clipboard.writeText(text)
    result.value = t('Copied ', '已复制 ') + name
  } catch {
    result.value = t('Copy unavailable. Use Download.', '无法复制，请使用下载。')
  }
}
</script>
<template>
  <div class="builder">
    <label>{{ t('Where do players connect?', '玩家从哪里进入服务器？') }}
      <select v-model="platform">
        <option value="single">{{ t('One Paper or Folia server', '一台 Paper 或 Folia 单服') }}</option>
        <option>Velocity</option><option>BungeeCord</option>
      </select>
    </label>
    <label>{{ t('Where will cases be saved?', '处罚记录存在哪里？') }}
      <select v-model="store">
        <option value="sqlite">SQLite</option><option value="mysql">MySQL</option>
        <option value="postgresql">PostgreSQL</option><option value="mongodb">MongoDB</option>
      </select>
    </label>
    <label v-if="network">{{ t('How should menus reach players?', '菜单如何发送到子服？') }}
      <select v-model="transport">
        <option value="plugin-message">{{ t('Player connection (default)', '玩家连接（默认）') }}</option>
        <option value="redis">Redis</option><option value="rabbitmq">RabbitMQ</option>
      </select>
    </label>
    <p v-if="store === 'sqlite' && !network">{{ t('These are the built-in defaults. A fresh installation needs no download.', '这就是单服默认配置，新装服务器无需下载。') }}</p>
    <p v-if="store === 'sqlite' && network">{{ t('Only use SQLite if every server can open the same file on one machine. For separate hosts choose a database server above.', '只有所有服务器都在同一台机器上且能打开同一个文件时才选 SQLite。多台机器请改选其他数据库。') }}</p>
    <p v-if="store === 'mongodb'">{{ t('Use a replica set. The database name is titanbans.', '请使用副本集，数据库名为 titanbans。') }}</p>
    <template v-if="Object.keys(config.variables).length">
      <p>{{ t('Set these environment variables in each server’s hosting panel. Use your own values in place of the examples.', '在每个进程的主机面板中添加下列环境变量，把示例换成自己的信息。') }}</p>
      <div v-for="(hint, key) in config.variables" :key="key">
        <code>{{ key }}</code> — {{ hint || (key === 'TB_DB_USER' ? t('Database username','数据库用户名') : t('Database password','数据库密码')) }}
      </div>
    </template>
    <section v-for="(text, name) in config.files" :key="name">
      <strong>{{ name === 'node.yml' ? platform : network ? t('Each game server','每台子服') : 'Paper / Folia' }}</strong>
      <div>plugins/{{ name === 'server.yml' ? 'TitanBansBukkit' : platform === 'Velocity' ? 'titanbans' : 'TitanBans' }}/{{ name }}</div>
      <a :href="'data:text/plain;charset=utf-8,' + encodeURIComponent(text)" :download="name">{{ t('Download','下载') }} {{ name }}</a>
      <button type="button" @click="copy(name, text)">{{ t('Copy','复制') }}</button>
      <details><summary>{{ t('Preview','预览') }}</summary><pre>{{ text }}</pre></details>
    </section>
    <div role="status">{{ result }}</div>
  </div>
</template>
<style scoped>
.builder{overflow-wrap:anywhere}
label,select{display:block;font-weight:600}
select{background:var(--vp-c-bg);color:var(--vp-c-text-1);border:1px solid var(--vp-c-divider);border-radius:8px;padding:9px 12px;margin:6px 0 16px;width:100%;appearance:auto}
section{background:var(--vp-c-bg-alt);margin:14px 0;padding:16px 20px;border-radius:12px}
section a,button{display:inline-block;font-weight:600;margin:12px 18px 8px 0;color:var(--vp-c-brand-1)}
summary{cursor:pointer}pre{overflow:auto;font-size:13px}
</style>
