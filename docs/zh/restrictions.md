# 聊天与交易限制

禁言默认只限制公共聊天。你可以把私聊也纳入禁言范围，还可以用单独的规则限制交易和付款。

## 禁言后为什么还能使用 /msg？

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

## 交易和付款

`scam-trading` 第一档限制 `shops:trade` 和 `auction:sell` 3 天。第二档限制 30 天，额外通过 LuckPerms 临时拒绝 `essentials.pay`。只有实际检查相应权限的插件才会响应权限限制。自定义行为需要交易插件接入 [RestrictionService](./api)。

多条处罚重叠时，解除其中一条后其余有效限制仍会保留。

修改规则后执行 `tb reload`，改过 `server.yml` 的游戏服要重启。
