# 箱子与交易

| 想禁止的操作 | 整类行为 ID | 只限指定材质的例子 |
| --- | --- | --- |
| 从箱子取出物品 | `titanbans:chest-withdraw` | `titanbans:chest-withdraw/diamond` |

**保护公共仓库。** 选「物品与箱子 → 从箱子取出」，填 `diamond, emerald`。玩家仍可存入物品，也可以拿取其他物品。这项限制适用于放在世界里的单箱和大箱。木桶、末影箱和插件仓库需要另行处理。双击归拢物品时，如果箱内有能合并的受限物品，整次归拢会取消。箱内没有匹配物品时，仍可整理自己的背包。拾取地上的掉落物是另一项操作。

**暂停村民交易。** 勾选「禁止村民交易」会限制村民和流浪商人的交易界面（`titanbans:villager-trade`）。插件商店、拍卖行和玩家付款需要[单独设置](./plugin-permissions)。

[选择操作和时长](./action-restrictions#builder) · [把规则加入处罚菜单](./action-restrictions#apply)

## 示例 · 公共仓库 {#example}

一天内可以归还钻石、拿走其他物品。所选范围内的普通箱子都会生效，包括私人箱子。

将下面这段放进 `config/punishments.yml` 的 `rules:` 下。

```yaml
  shared-storage:
    category: gameplay
    reason: "擅自取走仓库钻石"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1d (actions=[titanbans:chest-withdraw/diamond])
```

菜单文字放在 `locales/network/zh_CN.yml` 的 `rules:` 下。

```yaml
  shared-storage:
    name: "公共仓库"
    reason: "擅自取走仓库钻石"
```

在单服或代理控制台运行 `tb reload`。把 `River` 换成进过服的玩家，在游戏中用 `/punish River shared-storage` 预览，末尾不要附加理由。看不到规则时先[检查角色权限](./roles#limits)。
