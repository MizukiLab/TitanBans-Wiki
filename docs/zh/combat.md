# 战斗与 PvP

勾选「禁止 PvP」后，受罚玩家空手、换工具或使用弹射物都不能伤害其他玩家，仍可打怪。如果只想限制远程攻击，请保留「禁止 PvP」未勾选，只选「仅弹射物」。

| 选项 | 限制内容 | 行为 ID |
| --- | --- | --- |
| 禁止 PvP | 禁止伤害其他玩家，仍可打怪 | `titanbans:pvp` |
| 玩家战斗 → 仅近战 / 仅弹射物 | 只禁止对其他玩家造成对应类型的伤害 | `titanbans:pvp-melee` / `titanbans:pvp-projectile` |

只有服务器归到这名玩家名下的伤害才会被拦截。摔落等环境伤害不在此列。要一起保护牲畜，可以加上[禁止伤害动物](./animals)。

[选择操作和时长](./action-restrictions#builder) · [把规则加入处罚菜单](./action-restrictions#apply)

## 示例 · 出生点附近反复袭击新玩家 {#example}

30 天内首次暂停 PvP 一小时，第二次同时禁止 PvP 和使用末影珍珠七天，第三次起封禁七天。管理成员判断是否违规。规则名称不会划出出生点区域，限制在所选范围内都生效。

将下面这段放进 `config/punishments.yml` 的 `rules:` 下。

```yaml
  spawn-camping:
    category: gameplay
    reason: "在出生点袭击新玩家"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1h (actions=[titanbans:pvp])
      2: restrict 7d (actions=[titanbans:pvp, titanbans:ender-pearl])
      3: ban 7d
```

菜单文字放在 `locales/network/zh_CN.yml` 的 `rules:` 下。

```yaml
  spawn-camping:
    name: "出生点蹲守"
    reason: "在出生点袭击新玩家"
```

在单服或代理控制台运行 `tb reload`。把 `River` 换成进过服的玩家，在游戏中用 `/punish River spawn-camping` 预览，末尾不要附加理由。看不到规则时先[检查角色权限](./roles#limits)。

群组服的 `network` 包含大厅。想让玩家仍能进大厅，请改用[生存服分组设置](./recipes#teams)。
