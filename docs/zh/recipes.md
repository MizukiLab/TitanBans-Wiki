# 服规与团队配置示例

按遇到的情况选择示例。每个链接里都有规则和菜单文字。同一条规则只添加一次，翻译菜单时沿用规则 ID。保留原有的 `rules:` 和 `roles:` 标题。

| 遇到的情况 | 可复制的配置 |
| --- | --- |
| 公共仓库被搬空 | [禁止取走钻石，允许存入](./containers#example) |
| 伤害牧场动物 | [保留喂食和剪毛](./action-restrictions#apply) |
| 反复攻击新玩家 | [从暂停 PvP 到封禁](./combat#example) |
| 破坏红石装置 | [保护线路、拉杆和中继器](./redstone#example) |
| 滥用经济系统 | [暂停付款和村民交易](./combined#example) |
| 干扰排位赛 | [只暂停排位资格](./plugin-permissions#example) |
| 恶意广告 | [限制告示牌和成书](./writing#example)或[按规则固定封禁](./fixed-ban) |

示例默认范围为 `network`，单服表示整台服务器，群组服表示整个网络。默认版主可以在时长上限内执行新规则。想交给专门的团队处理，可参考下面两个角色。

## 让生存服团队只执行一条规则 {#teams}

在代理上确认 `config/network.yml` 的 `groups.survival` 包含实际子服名称。先添加[出生点蹲守规则](./combat#example)，将这条规则的 `scope: network` 改成 `scope: group:survival`，这样即使到了封禁档，玩家仍能进入大厅。

下面两个角色可以按需选用。把需要的角色放在 `config/roles.yml` 的 `roles:` 下，与 `helper:` 对齐，放在 `service-clients:` 之前。七天上限足以执行这条规则的三个档位。

```yaml
  survival-staff:
    limits:
      max-duration: 7d
      scopes:
        include: [group:survival]
    allowed-rules:
      include: [spawn-camping]
    actions:
      lookup:
        player: true
      punishments:
        issue-rule: true
```

执行 `tb reload`，通过[代理上的 LuckPerms](./roles#grant) 授予 `titanbans.role.survival-staff`。该角色只能对生存组执行这条规则，不能直接封禁或选择全网处罚。

## 让独立团队负责申诉 {#review}

同样放在 `roles:` 下，与 `helper:` 对齐，放在 `service-clients:` 之前。审批员能查普通案件并决定申诉结果，包括通过申诉作废案件。该角色没有直接封禁或执行服规的权限。

```yaml
  appeal-team:
    limits:
      scopes:
        include: [network]
    actions:
      lookup:
        player: true
        history: true
        case: true
      appeals:
        review: true
```

执行 `tb reload` 并授予 `titanbans.role.appeal-team`。审批员用 `/tb appeals` 打开[待审列表](./appeals)。两个独立角色请分配给不同成员，同一账号同时持有互不继承的角色会发生冲突，导致失去访问权限。
