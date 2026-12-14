# 作用域与限制

## 限制生效在哪里？

| 作用域 | 生效位置 |
|---|---|
| `network` | 全网，单服模式下表示整台服务器 |
| `group:survival` | `config/network.yml` 中 survival 组的成员 |
| `server:survival-1` | 代理注册的指定子服 |

单服只支持 `network`。群组服授予管理员对应的 `limits.scopes.include` 后，可用以下命令验证不同地点的结果。

```text
/titanbans mute River 10m group:survival Chat test
/titanbans check River survival-1
/titanbans check River lobby
```

全网封禁会断开连接。局部封禁默认按 `fallback-servers` 顺序尝试转移到允许进入的服务器，无法转移时断开。

## 私聊也需要禁言吗？

默认禁言针对 `public`。若希望规则同时限制私聊，把 `defaults.mute-channels` 改为 `[public, private]`。在各服 `server.yml` 中把实际使用的命令映射到 `private`。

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

## 交易和付款

`scam-trading` 第一档限制 `shops:trade` 和 `auction:sell` 3 天。第二档限制 30 天，额外通过 LuckPerms 临时拒绝 `essentials.pay`。只有实际检查相应权限的插件才会响应权限限制。自定义行为需要交易插件接入 [RestrictionService](./api)。

多条处罚重叠时，解除其中一条后其余有效限制仍会保留。
