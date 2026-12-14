# 快速开始

玩家通过代理进服？即使只有一台子服，也请看 [Velocity](./velocity) 或 [BungeeCord](./bungee) 教程。玩家直接连接 Paper 或 Folia 时，按下面三步安装。

## 1. 安装两个插件

1. 关闭服务器，解压 TitanBans 下载包。
2. 将 `backend/` 里的 Bukkit 版 JAR 和 [Bukkit 版 LuckPerms](https://luckperms.net/download) 放进服务器的 `plugins/` 文件夹。Folia 请选[兼容的 LuckPerms 版本](./compatibility)。
3. 启动服务器。TitanBans 会自动创建 SQLite 数据库和默认规则。下载包里的 `proxy/` 和 `examples/` 不用上传。

有基岩版玩家？查看[间歇泉安装位置和玩家名写法](./geyser)。

## 2. 给自己授权

在主机面板的**服务器控制台**执行下面这行命令。把 `Alex` 换成你的游戏名，开头不用加斜杠。

```text
lp user Alex permission set titanbans.role.moderator true
```

这条命令授予[版主角色](./roles#grant)（`moderator`），默认可以封禁或禁言最多 30 天。如果还需要作废案件或管理配置，可将命令里的 `moderator` 换成 `administrator`。

## 3. 在游戏里打开菜单

回到 **Minecraft 聊天框**，输入带斜杠的命令。把 `River` 换成一名进过服的普通玩家。

```text
/punish River
```

选择「行为规范 → 聊天刷屏」查看将要执行的处罚。点「取消」不会留下处罚记录。[查看图文操作步骤](./first-case)或[查询玩家记录](./cases)。
