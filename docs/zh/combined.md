# 组合与重叠限制

多项操作同时到期，用一条规则即可。需要分别定时、填写原因或独立申诉时，请拆成不同规则。

## 示例 · 同时限制村民交易与付款 {#example}

同时暂停村民交易和向他人付款一天。村民交易由 TitanBans 直接限制。付款部分需要 EssentialsX 通过 LuckPerms 检查 `essentials.pay`。使用其他经济插件时换成对应权限。

将下面这段放进 `config/punishments.yml` 的 `rules:` 下。

```yaml
  market-timeout:
    category: economy
    reason: "滥用交易和付款"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1d (actions=[titanbans:villager-trade], nodes=[essentials.pay])
```

菜单文字放在 `locales/network/zh_CN.yml` 的 `rules:` 下。

```yaml
  market-timeout:
    name: "暂停交易"
    reason: "滥用交易和付款"
```

在单服或代理控制台运行 `tb reload`。把 `River` 换成进过服的玩家，在游戏中用 `/punish River market-timeout` 预览，末尾不要附加理由。看不到规则时先[检查角色权限](./roles#limits)。

## 同一条规则怎样逐步加重？ {#trade}

要让不同档位限制不同操作，可以直接编辑 `config/punishments.yml` 中对应规则的 `ladder`。以自带的「交易诈骗」规则为例，插件统计最近 30 天内的违规次数。管理成员在[处罚菜单](./first-case)里选中规则后，可以先核对本次处罚。

| 违规次数 | 处罚内容 |
| --- | --- |
| 第一次 | 暂停交易和拍卖上架 3 天，玩家可以继续游戏。 |
| 第二次 | 两项限制延长至 30 天，同时暂停通过 EssentialsX 向其他玩家付款。 |
| 第三次及以后 | 封禁 7 天。 |

交易和拍卖上架需要相应插件接入行为检查。付款限制通过 LuckPerms 暂停 EssentialsX 的付款权限。[查看具体配置](./restrictions#trading)。

如果经济管理组只负责这一条规则，可以[限制角色可用的规则](./roles#limits)，再指定[负责的子服](./scopes)。分配权限时也要留意时长上限。上限为 1 天的成员无法执行第二档的 30 天限制。

## 两条限制同时生效，解除一条会怎样？ {#overlap}

例如，一条案件禁止丢弃所有物品，另一条只禁止丢弃钻石。解除第一条后，玩家可以丢弃其他物品，钻石限制会持续到第二条结束。

假设同一天有两条案件，一条暂停付款 1 天，另一条暂停排位 7 天。第二天，玩家原本有的付款权限恢复，排位限制还剩 6 天。

如果两条案件都限制了**同一个权限**，只解除一条，另一条仍然有效。每条案件结束时，TitanBans 只移除这条案件加上的临时限制，玩家原有的权限设置仍然适用。

处罚合理，想提前结束时，可以[撤销处罚](./corrections)。如果当时就罚错了，选择作废，插件会重新计算同一规则和生效范围内受影响的后续处罚。
