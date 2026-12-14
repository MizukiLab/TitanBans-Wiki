# 安装到 BungeeCord 群组服

代理装 **BungeeCord 插件**，每台子服装 **Bukkit 插件**。两边都要安装各自平台的 [LuckPerms](https://luckperms.net/download)。

## 1. 准备文件

1. 解压 TitanBans 下载包，取出插件 JAR。
2. 选择一套 [BungeeCord 配置示例](./examples)，或在[配置生成器](./builder)中选择 **BungeeCord**。所有服务器共用同一个[数据库](./databases)。没有使用 Redis 或 RabbitMQ 时，通信方式保留「玩家连接」。
3. 从刚才的页面下载 `node.yml` 和 `server.yml`。在主机面板里为代理和**每台子服**分别设置页面列出的环境变量。

## 2. 文件放在哪里？

先停服。目录不存在时手动创建。已经装过 TitanBans 的服务器，改动前请[备份](./migration)。

| 位置 | 文件 | 放入目录 |
|---|---|---|
| 代理 | `proxy/` 里的 BungeeCord 插件 | `plugins/` |
| 代理 | `node.yml` | `plugins/TitanBans/` |
| 每台子服 | `backend/` 里的 Bukkit 插件 | `plugins/` |
| 每台子服 | `server.yml` | `plugins/TitanBansBukkit/` |

## 3. 填入自己的子服名

先保持子服关闭。启动一次代理生成文件，然后关闭代理。打开 `plugins/TitanBans/config/network.yml`，按 `config.yml` 中 `servers` 下的实际名称填写子服。把大厅排在 `fallback-servers` 第一位，玩家无法进入某个游戏服时会优先转到大厅。

::: details 示例 · 一个大厅和一个生存服
```yaml
network-id: main
default-locale: zh_CN
time-zone: UTC
groups:
  hubs: [lobby]
  survival: [survival-1]
fallback-servers: [lobby]
```
:::

先启动代理，再启动子服。管理团队的[角色权限](./roles#grant)在代理上分配。
