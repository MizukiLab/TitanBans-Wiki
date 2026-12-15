# 建筑与红石

在[行为限制生成器](./action-restrictions#builder)里先选操作，再选方块。禁止放置活塞的玩家仍可以放石头。

| 想禁止的操作 | 整类行为 ID | 只限指定材质的例子 |
| --- | --- | --- |
| 破坏方块 | `titanbans:block-break` | `titanbans:block-break/diamond_ore` |
| 放置方块 | `titanbans:block-place` | `titanbans:block-place/piston` |
| 右键操作方块 | 需指定方块 | `titanbans:block-interact/lever` |

## 红石元件 {#redstone}

| 想达到的效果 | 在生成器中选择 |
| --- | --- |
| 不让玩家扩建活塞装置 | 放置 → 活塞、黏性活塞、侦测器 |
| 保护已有线路 | 破坏 → 红石线、中继器、比较器 |
| 不让玩家开关拉杆或调整延迟 | 右键操作 → 拉杆、中继器 |

放置和破坏按**世界里的方块**匹配。地上的红石线是 `redstone_wire`，背包里的红石粉是 `redstone`。墙上的红石火把和落地火把也要分别选。列表里没有的元件可以在「补充 ID」里填，比如 `birch_button`。

右键拉杆对应 `titanbans:block-interact/lever`。它不会阻止玩家踩压力板，也不会停止已有电路。若还要禁止拆掉拉杆，需再加一项「破坏 → 拉杆」。

[选择操作和时长](./action-restrictions#builder) · [把规则加入处罚菜单](./action-restrictions#apply)

## 示例 · 保护已有线路 {#example}

禁止破坏红石线、拨动拉杆和调整中继器延迟。限制同样适用于范围内的其他建筑，已有电路仍能运转。

将下面这段放进 `config/punishments.yml` 的 `rules:` 下。

```yaml
  circuit-damage:
    category: gameplay
    reason: "干扰红石线路"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1d (actions=[titanbans:block-break/redstone_wire, titanbans:block-interact/lever, titanbans:block-interact/repeater])
```

菜单文字放在 `locales/network/zh_CN.yml` 的 `rules:` 下。

```yaml
  circuit-damage:
    name: "线路保护"
    reason: "干扰红石线路"
```

在单服或代理控制台运行 `tb reload`。把 `River` 换成进过服的玩家，在游戏中用 `/punish River circuit-damage` 预览，末尾不要附加理由。看不到规则时先[检查角色权限](./roles#limits)。
