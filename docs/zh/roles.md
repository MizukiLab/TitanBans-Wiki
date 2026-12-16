<script setup>
import ModerationBuilder from '../.vitepress/theme/ModerationBuilder.vue'
</script>

# 角色与权限

角色决定成员能使用哪些规则、能否直接处罚玩家，以及最长能罚多久。通过 LuckPerms 分配内置角色即可使用，无需修改配置。

参考[生存服管理组与独立申诉团队示例](./recipes#teams)。

## 默认角色

| 角色 | 主要权限 | 上限 |
|---|---|---|
| 协管 `helper` | 查询、提醒、按规则处理聊天刷屏和辱骂与骚扰 | 1 天 |
| 版主 `moderator` | 继承 helper，可直接处罚、改案件、审理申诉 | 30 天 |
| 管理员 `administrator` | 继承 moderator，可作废、管理配置，受保护 | 允许永久 |

**使用规则和直接执行命令是两种权限。** 例如，玩家在 30 天内第三次违反「辱骂与骚扰」规则时，协管可以按规则封禁该玩家 1 天，但不能用 `/tb ban` 自定时长。[查看内置规则](./rules#defaults)。

## 怎样授权？ {#grant}

在单服或代理控制台通过 LuckPerms 给成员分配角色。TitanBans 会从 `config/roles.yml` 读取该角色的权限。

把 `Alex` 换成玩家名，在对应的控制台**只执行自己平台那一行**。想授予协管角色，把 `moderator` 改成 `helper`。要授予管理员角色，改成 `administrator`。

| 在哪里输入 | 命令 |
|---|---|
| Spigot / Paper / Folia 单服控制台 | `lp user Alex permission set titanbans.role.moderator true` |
| Velocity 代理控制台 | `lpv user Alex permission set titanbans.role.moderator true` |
| BungeeCord 代理控制台 | `lpb user Alex permission set titanbans.role.moderator true` |

撤回角色时，把 `set titanbans.role.moderator true` 改为 `unset titanbans.role.moderator`。建议每人分配一个角色，多个互不继承的角色可能冲突。

## 只让协管处理刷屏，怎么改？ {#limits}

在单服或代理上打开 `config/roles.yml`，找到 `roles → helper → allowed-rules`，将 `include: [chat-spam, abuse]` 改成 `include: [chat-spam]`。保存后在控制台运行 `titanbans reload`。所有协管都会受到影响。默认版主有自己的规则列表，仍能使用全部规则。

如果只有部分成员需要不同权限，可以[单独创建一个角色](./fixed-ban)。要调整处罚时长，请看[处罚规则](./rules)。

## 可以处罚哪些人？ {#targets}

默认情况下，版主可以处罚普通玩家和协管，不能处罚另一位版主或管理员。若要允许处罚相同角色的成员，将 `limits.targets` 设为 `same-or-lower-roles`。保留 `lower-roles` 即可排除同级。对受保护的目标，即使有权处罚也需要额外确认。

还可以用[生效范围](./scopes)限制管理区域。例如，生存服管理组只授予 `group:survival` 范围，使用的规则也要设为相同范围。

案件提醒也遵守角色的范围设置。只负责生存服的管理员不会收到其他范围的案件提醒，隐藏案件也一样。

## 权限名称分别代表什么？ {#actions}

在 LuckPerms 中给玩家授予**角色节点**。下表中的动作写在 `roles.yml` 内，表格按默认配置整理。

| 操作 | 角色动作 | 默认最低角色 |
|---|---|---|
| 预览并执行允许的服规 | `punishments.issue-rule` | helper |
| 查询玩家及生效限制 | `lookup.player` | helper |
| 查询历史 | `lookup.history` | helper |
| 查看案件、内部备注 | `lookup.case` | helper |
| 切换自己的提醒 | `personal.alerts` | helper |
| 直接封禁账号或 IP | `punishments.ban` | moderator |
| 直接禁言 | `punishments.mute` | moderator |
| 直接踢出 | `punishments.kick` | moderator |
| 直接警告 | `punishments.warn` | moderator |
| 通过 API 直接限制权限或行为 | `punishments.restrict` | moderator |
| 解除生效中的处罚或 IP 封禁 | `punishments.revoke` | moderator |
| 查看有权访问的隐藏案件 | `lookup.shadow` | moderator |
| 执行隐藏处罚 | `punishments.shadow` + `lookup.shadow` | moderator |
| 添加内部备注 | `cases.add-note` | moderator |
| 编辑自定义字段 | `cases.edit-metadata` | moderator |
| 修改理由或时长 | `cases.amend` | moderator |
| 审批申诉 | `appeals.review` | moderator |
| 直接作废误罚 | `cases.void` | administrator |
| 重载、查看运行状态、重置违规计数 | `admin.manage` | administrator |

仅按规则处理时，可授予指定服规而不开放直接封禁。若要允许规则里的封禁，请省略 `ban`，显式写 `ban: false` 会连规则里的封禁一起禁止。参见[固定封禁](./fixed-ban)。编辑案件还需要查看该案件的权限。对接插件请使用 [API 角色映射](./api)。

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

## 角色生成器 {#builder}

想让巡查员处理聊天问题，但不能直接指定封禁时长？下方会创建一个独立角色，可以查询玩家并执行允许的服规。默认的 `chat-*` 匹配 `chat-spam` 和今后所有以 `chat-` 开头的规则。只想允许一条就填完整 ID。多项用逗号分隔。

<ModerationBuilder mode="role" />

保存后运行 `tb reload`，再按[授权步骤](#grant)授予权限。默认示例在单服控制台执行 `lp user Alex permission set titanbans.role.patrol true`。若填了自定义 `permission`，请使用生成的节点。不要给成员同时分配两个互不继承的角色。

### 规则与管理范围怎样配合？ {#selectors}

| 需求 | 在生成器中填写 |
| --- | --- |
| 除作弊外可处理所有规则 | 允许使用的规则填 `*`，排除的规则填 `cheating` |
| 只管指定生存子服 | 允许的范围填 `server:survival-*`，排除的范围填 `server:survival-2` |
| 按整个生存组处罚 | 允许的范围填 `group:survival`，对应规则也选这个分组 |
| 管理任意单个子服 | 填 `server:*`。要执行全网规则还需要 `network` |

`allowed-rules.exclude` 优先于允许列表。使用具体规则名时，规则必须已存在。手写带星号的选择器时请加引号。分组授权只匹配该分组，想单独管理组内某台服务器还要列出对应的 `server:` 选择器。`limits.scopes.exclude` 排除了某台服务器后，覆盖它的分组和全网处罚也会被拒绝。排除一个组会同时排除它的成员。

`protected: true` 会要求额外确认，目标层级限制仍然生效。`max-duration: unlimited` 取消临时处罚上限，永久处罚还需 `allow-permanent: true`。这个角色没有继承其他角色的权限。若给现有高级角色排除某条服规，请同时核对其直接处罚权限。
