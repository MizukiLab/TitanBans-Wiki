<script setup>
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { settings } from './settings.mjs'
const { lang } = useData()
const t = (en, zh) => lang.value === 'zh-CN' ? zh : en
const props = defineProps({
  preset: String,
  database: { type: String, default: 'sqlite' },
  messaging: { type: String, default: 'plugin-message' }
})
const platform = ref(props.preset || 'single')
const store = ref(props.database)
const transport = ref(props.messaging)
const policy = ref('deny')
const network = computed(() => platform.value !== 'single')
const config = computed(() => settings(platform.value, store.value, transport.value, policy.value))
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
    <label v-if="!preset">{{ t('Where do players connect?', '玩家从哪里进入服务器？') }}
      <select v-model="platform">
        <option value="single">{{ t('One Spigot, Paper or Folia server', '一台 Spigot、Paper 或 Folia 单服') }}</option>
        <option>Velocity</option><option>BungeeCord</option>
      </select>
    </label>
    <label v-if="!preset">{{ t('Where will cases be saved?', '处罚记录存在哪里？') }}
      <select v-model="store">
        <option value="sqlite">SQLite</option><option value="mysql">MySQL</option>
        <option value="postgresql">PostgreSQL</option><option value="mongodb">MongoDB</option>
      </select>
    </label>
    <label v-if="!preset && network">{{ t('How should menus reach players?', '菜单如何发送到子服？') }}
      <select v-model="transport">
        <option value="plugin-message">{{ t('Player connection (default)', '玩家连接（默认）') }}</option>
        <option value="redis">Redis</option><option value="rabbitmq">RabbitMQ</option>
      </select>
    </label>
    <label v-if="!preset">{{ t('What if the database cannot check bans?', '无法查询封禁记录时怎么办？') }}
      <select v-model="policy">
        <option value="deny">{{ t('Refuse logins (default)', '拒绝登录（默认）') }}</option>
        <option value="allow">{{ t('Allow logins', '允许登录') }}</option>
      </select>
    </label>
    <p v-if="policy === 'allow'">{{ t('Banned players may be able to join during a database outage.', '数据库故障期间，被封禁的玩家也可能进入服务器。') }}</p>
    <p v-if="store === 'sqlite' && !network && policy === 'deny'">{{ t('These are the built-in defaults. A fresh installation needs no download.', '这就是单服默认配置，新装服务器无需下载。') }}</p>
    <p v-if="store === 'sqlite' && network">{{ t('Only use SQLite if every server can open the same file on one machine. For separate hosts, use MySQL, PostgreSQL or a MongoDB replica set.', '只有所有服务器都在同一台机器上且能打开同一个文件时才选 SQLite。多台机器请改选其他数据库。') }}</p>
    <p v-if="store === 'mysql' || store === 'postgresql'">{{ t('Create the database first. In the example address, replace db.example.org, the port and titanbans with your host, port and database name.', '请先创建数据库。将示例地址里的 db.example.org、端口和 titanbans 换成你的主机、端口和库名。') }}</p>
    <p v-if="store === 'mongodb'">{{ t('Use a replica set. The database name is titanbans.', '请使用副本集，数据库名为 titanbans。') }}</p>
    <template v-if="Object.keys(config.variables).length">
      <p>{{ t('Set the following environment variables in your hosting panel using your own values. On a network, do this on the proxy and every game server.', '在主机面板中添加以下环境变量，示例值换成你自己的信息。群组服需要在代理和每台子服上分别设置。') }}</p>
      <div v-for="(hint, key) in config.variables" :key="key">
        <code>{{ key }}</code> — {{ hint || (key === 'TB_DB_USER' ? t('Database username','数据库用户名') : t('Database password','数据库密码')) }}
      </div>
      <details>
        <summary>{{ t('No environment variables in your panel?', '面板不支持设置环境变量？') }}</summary>
        <p>{{ t('Open the downloaded YAML files and replace each placeholder, including the dollar sign and braces, with its value. Keep the quotes. Keep these files private if they contain passwords.', '打开下载的 YAML 文件，将每个占位符连同美元符号和花括号一起换成实际值，保留引号。请勿公开含有密码的配置文件。') }}</p>
        <p v-if="store === 'mysql' || store === 'postgresql'"><code v-pre>username: "${TB_DB_USER}"</code> → <code>username: "alex"</code></p>
      </details>
    </template>
    <section v-for="(text, name) in config.files" :key="name">
      <strong>{{ name === 'node.yml' ? platform : network ? t('Each game server','每台子服') : 'Spigot / Paper / Folia' }}</strong>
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
summary{cursor:pointer}
.builder details{min-width:0}
.builder pre{white-space:pre;max-width:100%;overflow:auto;font-size:13px}
</style>
