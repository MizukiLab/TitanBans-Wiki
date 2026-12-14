# BungeeCord 群组服

本指南介绍 BungeeCord 代理与 Paper 子服组成的群组网络。选择平台构建前，请先查看[实测兼容性](./compatibility)。

先让玩家能通过 BungeeCord 正常进入并切换子服。记下代理配置 `config.yml` 中 `servers` 下的名称，例如 `lobby` 和 `survival-1`。

## 代理端

1. 在代理 `plugins/` 安装 BungeeCord 版 LuckPerms 和发行包 `proxy/` 目录中的 BungeeCord 插件 JAR。首次启动生成文件后停服。
2. 打开 `plugins/TitanBans/node.yml`。默认使用 MongoDB 副本集，需要设置 `TB_MONGO_URI`。也可替换整个 [database 配置块](./databases)。
3. 修改 `config/network.yml`，按实际名称配置分组和回退服务器。以下示例保留 `main` 作为网络 ID。

```yaml
network-id: main
default-locale: zh_CN
time-zone: UTC
groups:
  hubs: [lobby]
  survival: [survival-1]
fallback-servers: [lobby]
```

启动代理，在代理控制台运行 `titanbans setup` 和 `titanbans health`。先修复输出中的文件路径或数据库错误，再启动子服。

## 每台 Paper 子服

1. 安装 Bukkit 版 LuckPerms 和发行包 `backend/` 目录中的 Bukkit 插件 JAR。
2. 新建 `plugins/TitanBansBukkit/`，将发行包的 `examples/network.yml` 复制为其中的 `server.yml`。已有文件请先备份。
3. 核对 `mode: network`。将代理的 `network-id`、`database` 和 `messaging` 三段同步到每台子服，配置相同环境变量，再启动。

## 验证双向通信

测试管理员登录后，在代理控制台授权，替换 `Alex`。

```text
lpb user Alex permission set titanbans.role.moderator true
```

从代理进入大厅，执行[测试处罚](./first-case)，带处罚切换到生存服并复查。若命令可用但菜单打不开，检查[消息通信](./messaging)。
