# Paper 与 Folia 单服

适用于一台独立运行的 Paper 或 Folia。准备 [兼容的 Java 与 LuckPerms](./compatibility)，然后停止服务器。

## 安装

1. 将 `backend/titanbans-bukkit-1.0.0-all.jar` 与 LuckPerms 放进 `plugins/`。
2. 启动服务器，等待控制台显示 `Done`。打开 `plugins/TitanBansBukkit/server.yml`。
3. 核对以下字段，保留文件中的其余设置。新安装无需更改。

```yaml
mode: standalone
network-id: main
database:
  type: sqlite
  file: data/titanbans.db
```

相对路径从插件目录开始。旧版文件缺少 `mode` 时仍按群组服启动。如果要沿用旧数据，先看[模式切换](./migration)。

## 完成检查

在游戏服控制台执行以下命令，每行单独运行。

```text
titanbans setup
titanbans health
titanbans ladder show chat-spam
```

确认数据库可用且能够列出规则阶梯。给测试管理员授予[角色](./roles)，然后[验证第一次处罚](./first-case)。单服的作用域用 `network`，表示整台服务器。
