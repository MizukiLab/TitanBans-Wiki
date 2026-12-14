# 快速开始

这篇教程带你在一台全新的 Paper 服务器上安装 TitanBans，并用两个测试账号验证一次禁言。默认配置已经包含 SQLite、管理角色和处罚规则。

::: tip 使用代理？
请直接使用 [Velocity 教程](./velocity) 或 [BungeeCord 教程](./bungee)。还没选好架构？先看[部署模式](./overview)。
:::

## 1. 安装插件

准备运行 Java 21 或更高版本的 [Paper](https://papermc.io/downloads/paper) 1.21.7+ 服务器。从 [LuckPerms](https://luckperms.net/download) 下载 Bukkit 版本，再解压 TitanBans 1.0.0 发行包。

停止服务器，把 LuckPerms 和发行包 `backend/` 里的插件放到服务器目录下。版本号可能不同。

```text
plugins/
├── LuckPerms-Bukkit-5.5.17.jar
└── titanbans-bukkit-1.0.0-all.jar
```

## 2. 检查启动状态

启动服务器，等控制台显示 `Done`，在**服务器控制台**逐行运行。

```text
titanbans setup
titanbans health
```

检查数据库连接和配置加载结果。新安装会生成 `plugins/TitanBansBukkit/server.yml`，其中 `mode` 应为 `standalone`。如果提示连接 MongoDB，先看[故障排查](./faq)。

## 3. 给管理员授权

让两个账号进服。以下示例中的 `Alex` 是管理员，`River` 是测试玩家。替换为实际玩家名，在**控制台**执行。

```text
lp user Alex permission set titanbans.role.moderator true
```

## 4. 试一次禁言

先让 River 发言，确认 Alex 能收到。接着让 Alex 在**游戏内**执行。

```text
/titanbans mute River 5m network Chat test
/titanbans check River
```

River 再次发言时应看到禁言提示。Alex 应收不到这条消息。

## 5. 解除并核对记录

```text
/titanbans unmute River Test complete
/titanbans history River
```

确认聊天恢复，历史中仍能查到案件。现在可以用 `/punish River` 打开规则菜单，预览时长后取消。

![River 的处罚菜单，第二行显示三个分类](/images/zh/menu.webp)

书、绿宝石和剑分别对应行为规范、经济交易和游戏玩法。选择底部的「取消」即可退出。

## 下一步

- [调整默认禁言时长](./rules)
- [分配不同管理权限](./roles)
- [查看命令速查表](./commands)
