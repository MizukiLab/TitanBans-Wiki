# 角色与权限

先看成员负责什么，再用 LuckPerms 给他一个角色。使用默认角色无需改配置。单服在游戏服授权，群组服在代理授权。

**按规则处罚和直接指定处罚是两种权限。** 例如协管可以用 `/punish River abuse` 处理辱骂与骚扰。按默认规则，30 天内第三次会封禁 1 天。协管可以确认这次封禁，但不能用 `/tb ban` 自己指定时长。

## LuckPerms 和 TitanBans 怎么分工？

在 LuckPerms 中给 Alex 授予 `titanbans.role.helper`，Alex 就成了协管。TitanBans 从 `config/roles.yml` 读取协管能用的规则。例如 `chat-spam` 就是「聊天刷屏」的规则名，具体罚多久由 `config/punishments.yml` 里的[处罚规则](./rules)决定。

## 默认角色

| 角色 | 主要权限 | 上限 |
|---|---|---|
| 协管 `helper` | 查询、提醒、按规则处理聊天刷屏和辱骂与骚扰 | 1 天 |
| 版主 `moderator` | 继承 helper，可直接处罚、改案件、审理申诉 | 30 天 |
| 管理员 `administrator` | 继承 moderator，可作废、管理配置，受保护 | 允许永久 |

## 怎样授权？ {#grant}

把 `Alex` 换成玩家名，在对应的控制台**只执行自己平台那一行**。想授予协管角色，把 `moderator` 改成 `helper`。要授予管理员角色，改成 `administrator`。

| 在哪里输入 | 命令 |
|---|---|
| Paper / Folia 单服控制台 | `lp user Alex permission set titanbans.role.moderator true` |
| Velocity 代理控制台 | `lpv user Alex permission set titanbans.role.moderator true` |
| BungeeCord 代理控制台 | `lpb user Alex permission set titanbans.role.moderator true` |

撤回角色时，把 `set titanbans.role.moderator true` 改为 `unset titanbans.role.moderator`。建议每人分配一个角色，多个互不继承的角色可能冲突。

## 只让协管处理刷屏，怎么改？ {#limits}

在单服或代理上打开 `config/roles.yml`，找到 `roles → helper → allowed-rules`，将 `include: [chat-spam, abuse]` 改成 `include: [chat-spam]`。保存后在控制台运行 `titanbans reload`。所有协管都会受到影响。默认版主有自己的规则列表，仍能使用全部规则。

如果只有部分成员需要不同权限，可以[单独创建一个角色](./fixed-ban)。默认权限够用时，直接[打开处罚菜单](./first-case)。

## 权限名称分别代表什么？ {#actions}

在 LuckPerms 中给玩家授予**角色节点**。下表中的动作写在 `roles.yml` 内，表格按默认配置整理。

| 要执行的操作 | 动作 | 最低默认角色 |
|---|---|---|
| 预览并执行允许的规则 | `punishments.issue-rule` | helper |
| 查询历史 | `lookup.history` | helper |
| 直接用命令封禁账号或 IP | `punishments.ban` | moderator |
| 解除封禁或禁言 | `punishments.revoke` | moderator |
| 审理申诉 | `appeals.review` | moderator |
| 作废误罚 | `cases.void` | administrator |

即使 helper 有权执行某条规则，如果下一档超过一天也可能被拒绝。调整上限前，先用 `/tb ladder status River chat-spam` 查看下一档。


::: details 可选 · 添加只读审核员

将以下内容放在 `roles:` 下，与 `helper:` 对齐，运行 `titanbans reload`，再授予 `titanbans.role.reviewer`。

```yaml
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
