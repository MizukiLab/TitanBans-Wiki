# 第三方插件权限

在[行为限制生成器](./action-restrictions#builder)里选「插件权限」，填入目标插件检查的 LuckPerms 权限节点，例如 `essentials.pay`。多个节点用逗号分开。可以同时勾选「禁止村民交易」，两项会随同一个案件到期。

先查负责这项操作的插件，看它是否给下表左右两项分别设置了权限。如果两项操作共用一个权限，暂停后两项都会受影响。

| 暂停的操作 | 仍可使用的功能 |
| --- | --- |
| 加入排位赛 | 休闲对局和练习 |
| 上架拍卖品 | 购买和竞价 |
| 向其他玩家付款 | 收款 |
| 邀请新成员加入公会 | 保留会籍，继续参与公会聊天 |
| 发起传送请求 | 接受其他玩家的传送请求 |
| 设置新家 | 回到已有的家 |

可以先看[暂停付款一天的完整配置](./restrictions#permissions)，再把付款权限换成目标插件实际检查的权限。插件下次检查这项权限时，限制就会生效。

**没有单独的权限怎么办？** 有些商店会在成交前询问 TitanBans 是否允许交易。你可以向插件作者确认是否支持 [TitanBans 行为检查](./api)。如果要限制的是聊天，可以直接[按频道禁言](./restrictions#channels)。

[选择操作和时长](./action-restrictions#builder) · [把规则加入处罚菜单](./action-restrictions#apply)

## 示例 · 暂停排位资格 {#example}

把 `arena.queue.ranked` 换成匹配插件实际检查的排位权限。只有休闲和排位分开检查，才能保留休闲对局。不会强制玩家退出正在进行的对局。

将下面这段放进 `config/punishments.yml` 的 `rules:` 下。

```yaml
  ranked-timeout:
    category: gameplay
    reason: "干扰排位比赛"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 7d (nodes=[arena.queue.ranked])
```

菜单文字放在 `locales/network/zh_CN.yml` 的 `rules:` 下。

```yaml
  ranked-timeout:
    name: "暂停排位资格"
    reason: "干扰排位比赛"
```

在单服或代理控制台运行 `tb reload`。把 `River` 换成进过服的玩家，在游戏中用 `/punish River ranked-timeout` 预览，末尾不要附加理由。看不到规则时先[检查角色权限](./roles#limits)。
