# 聊天、权限与交易限制

禁言默认只限制公共聊天。你可以把私聊也纳入禁言范围，还可以用单独的规则限制交易和付款。

想只暂停排位、保留休闲对局，或了解两条限制同时生效时会怎样？先看[行为限制](./action-restrictions)。

## 禁言后为什么还能使用 /msg？ {#channels}

若希望规则同时限制私聊，在 `config/punishments.yml` 中把 `defaults.mute-channels` 改为 `[public, private]`。在各服 `server.yml` 中把实际使用的命令映射到 `private`。

```yaml
chat:
  apply-chat-restrictions: true
  apply-command-restrictions: true
  command-channels:
    msg: private
    tell: private
    w: private
    reply: private
```

## 交易和付款 {#trading}

`scam-trading` 第一档限制 `shops:trade` 和 `auction:sell` 3 天。第二档限制 30 天，额外通过 LuckPerms 临时拒绝 `essentials.pay`。只有实际检查相应权限的插件才会响应权限限制。自定义行为需要交易插件接入 [RestrictionService](./api)。

多条处罚重叠时，解除其中一条后其余有效限制仍会保留。

修改规则后执行 `tb reload`，改过 `server.yml` 的游戏服要重启。

## 只暂停指定权限，玩家仍可游戏 {#permissions}

先查目标插件使用的权限。例如，EssentialsX 付款需要 `essentials.pay`。把这个示例加入 `config/punishments.yml` 的 `rules:` 下，与 `chat-spam` 对齐。

```yaml
  payment-abuse:
    category: economy
    reason: "Payment abuse"
    scope: network
    ladder:
      1: restrict 1d (nodes=[essentials.pay])
```

在单服或代理执行 `tb reload`。获授权后，用 `/punish River payment-abuse` 预览。确认后，玩家仍可游戏，付款权限暂停一天。还可以[配置菜单名称](./fixed-ban)或[限制生效范围](./scopes)。

## 还可以暂停哪些操作？ {#examples}

使用 EssentialsX 时，可以任选下表一行，替换上面示例中 `ladder` 下的第一档。如果使用其他插件，请换成该插件实际检查的权限。

| 目的 | 第一档写法 |
|---|---|
| 15 分钟内不能发起传送请求 | `1: restrict 15m (nodes=[essentials.tpa])` |
| 1 小时内不能领取礼包 | `1: restrict 1h (nodes=[essentials.kit])` |
| 1 天内不能开启飞行 | `1: restrict 1d (nodes=[essentials.fly])` |
| 6 小时内不能设置新的家 | `1: restrict 6h (nodes=[essentials.sethome])` |

限制在插件检查权限时生效。原本设置的家会保留，已经在飞行的玩家可能要等插件再次检查权限才会受到限制。要禁止上架拍卖品，可以使用拍卖插件提供的上架权限，或由插件接入上文的交易行为检查。

要同时暂停多个权限可用 `nodes=[essentials.pay, essentials.tpa]`。礼包请确认目标插件检查的权限，例如 `essentials.kit`。只有检查对应权限的操作会受到影响。案件结束时 TitanBans 移除自己添加的临时拒绝，玩家原有权限和其他仍生效的限制继续适用。
