# 角色与权限

LuckPerms 负责分配角色，`config/roles.yml` 决定每个角色能做什么。单服在游戏服授权，群组服在代理授权。

## 默认角色

| 角色 | 主要权限 | 上限 |
|---|---|---|
| `helper` | 查询、提醒、使用 `chat-spam` 和 `abuse` | 1 天 |
| `moderator` | 继承 helper，可直接处罚、改案件、审理申诉 | 30 天 |
| `administrator` | 继承 moderator，可作废、管理配置，受保护 | 允许永久 |

## 怎样授权？

默认节点是 `titanbans.role.<角色ID>`。按平台选一行，在对应控制台运行。

```text
lp user Alex permission set titanbans.role.moderator true
lpv user Alex permission set titanbans.role.moderator true
lpb user Alex permission set titanbans.role.moderator true
```

分别对应 Bukkit、Velocity、BungeeCord。撤回角色可运行 `lp user Alex permission unset titanbans.role.moderator`，代理上替换命令前缀。

## 示例：增加只读审核员

把以下子项加入现有 `roles:`，运行 `titanbans reload`，再授予 `titanbans.role.reviewer`。

```yaml
roles:
  reviewer:
    limits:
      scopes:
        include: [network]
    actions:
      lookup:
        player: true
        history: true
        case: true
```

同一继承链取最高角色。无继承关系的多个角色会产生冲突并失去访问权限。子角色显式写出的 `include` 或 `exclude` 会替换对应的父级列表。

授予了角色却不能处罚时，依次检查目标等级、`allowed-rules`、时长上限、作用域和[动作权限](./commands)。

## 验证只读角色

使用没有其他管理角色的测试账号。在命令所在节点授予 `titanbans.role.reviewer` 后重新登录。用 `/tb history River` 查询历史，再用 `/tb case <编号>` 打开已知案件。在测试服确认 `/tb mute River 5m network Test` 会被拒绝。如果意外成功，请立即在控制台解除测试禁言，再检查 LuckPerms 继承的权限组。

默认 moderator 可在时长和作用域限制内执行临时 [IP 封禁](./commands)。避免使用共享同一连接的账号测试 IP 封禁。
