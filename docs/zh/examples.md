<script setup>
import Builder from '../.vitepress/theme/Builder.vue'
</script>

# 配置示例

新开的 Paper 或 Folia 单服[装好插件](./quick-start)就能用。已有处罚记录的服务器请先[备份并迁移数据](./migration)。只更换数据库地址，旧记录会留在原来的数据库里。

想调整服规？可以看[固定封禁 1 天](./fixed-ban)、[先警告再禁言](./custom-rule)或[两套刷屏处罚示例](#spam)。

## 按开服方式选择

展开一套示例就能看到下载按钮和文件路径。群组服把 `node.yml` 放在代理上，每台子服使用同一份 `server.yml`。示例使用 `network-id: main`。如果原来的 `network-id` 不同，请在所有文件中保留原值。

::: details Paper 或 Folia 单服 · SQLite（默认）

<Builder preset="single" database="sqlite" messaging="plugin-message" />

:::

::: details 单服 · 使用主机商提供的 MySQL

<Builder preset="single" database="mysql" messaging="plugin-message" />

:::

::: details Velocity 同机群组服 · 共享 SQLite 文件
菜单通过玩家连接传输，无需安装 Redis 或 RabbitMQ。

<Builder preset="Velocity" database="sqlite" messaging="plugin-message" />

:::

::: details Velocity 多机群组服 · MySQL
菜单通过玩家连接传输，无需安装 Redis 或 RabbitMQ。

<Builder preset="Velocity" database="mysql" messaging="plugin-message" />

:::

::: details BungeeCord 群组服 · PostgreSQL 和 Redis

<Builder preset="BungeeCord" database="postgresql" messaging="redis" />

:::

::: details Velocity 群组服 · MongoDB 副本集和 RabbitMQ

<Builder preset="Velocity" database="mongodb" messaging="rabbitmq" />

:::

想换数据库或通信方式？在[配置生成器](./builder)里自由组合。修改这些文件后需要重启。[Velocity](./velocity) 和 [BungeeCord](./bungee) 还要填写实际子服名，先启动代理，再启动子服。

## 调整刷屏处罚 {#spam}

在单服或代理上打开 [`config/punishments.yml`](./configuration)，找到 `rules` 下的 `chat-spam`。下面两套选一套，只替换 `ladder` 这一段，保持原有缩进，保留分类、原因和其他规则。数字代表违规次数，默认统计最近 30 天。

### 先提醒，再禁言

第一次警告，第二次禁言 10 分钟，第三次起禁言 1 小时。

```yaml
    ladder:
      1: warn
      2: mute 10m
      3: mute 1h
```

### 首次就禁言

第一次禁言 1 小时，第二次禁言 6 小时，第三次起禁言 1 天。

```yaml
    ladder:
      1: mute 1h
      2: mute 6h
      3: mute 1d
```

保存后在同一台单服或代理的控制台运行 `titanbans reload`。管理员的[处罚时长上限](./roles)仍然生效。想知道下次会罚多久，在游戏中将 `River` 换成玩家名，输入 `/tb ladder status River chat-spam` 即可查询，不会执行处罚。[了解累进规则](./rules)
