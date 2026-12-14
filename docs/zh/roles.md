# 角色与权限

LuckPerms 负责分配角色，`config/roles.yml` 决定每个角色能做什么。单服在游戏服授权，群组服在代理授权。

## 默认角色

| 角色 | 主要权限 | 上限 |
|---|---|---|
| `helper` | 查询、提醒、使用 `chat-spam` 和 `abuse` | 1 天 |
| `moderator` | 继承 helper，可直接处罚、改案件、审理申诉 | 30 天 |
| `administrator` | 继承 moderator，可作废、管理配置，受保护 | 允许永久 |

## 怎样授权？ {#grant}

把 `Alex` 换成玩家名，在对应的控制台**只执行自己平台那一行**。想授予协管角色，把 `moderator` 改成 `helper`。

| 在哪里输入 | 命令 |
|---|---|
| Paper / Folia 单服控制台 | `lp user Alex permission set titanbans.role.moderator true` |
| Velocity 代理控制台 | `lpv user Alex permission set titanbans.role.moderator true` |
| BungeeCord 代理控制台 | `lpb user Alex permission set titanbans.role.moderator true` |

撤回角色时，把 `set titanbans.role.moderator true` 改为 `unset titanbans.role.moderator`。建议每人分配一个角色，多个互不继承的角色可能冲突。

## 该给什么角色？ {#actions}

在 LuckPerms 中给玩家授予**角色节点**。下表中的动作写在 `roles.yml` 内，表格按默认配置整理。

| 要执行的操作 | 动作 | 最低默认角色 |
|---|---|---|
| 预览并执行允许的规则 | `punishments.issue-rule` | helper |
| 查询历史 | `lookup.history` | helper |
| 临时封禁账号或 IP | `punishments.ban` | moderator |
| 解除封禁或禁言 | `punishments.revoke` | moderator |
| 审理申诉 | `appeals.review` | moderator |
| 作废误罚 | `cases.void` | administrator |

即使 helper 有权执行某条规则，如果下一档超过一天也可能被拒绝。调整上限前，先用 `/tb ladder status River chat-spam` 查看下一档。


::: details 可选 · 添加只读审核员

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

:::
