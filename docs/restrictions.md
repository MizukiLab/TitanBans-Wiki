# Chat and trading restrictions

A mute blocks public chat by default. You can also include private messages or use a separate rule to limit trading and payments.

## Why can a muted player still use /msg?

To include private messages, set `defaults.mute-channels` to `[public, private]` in `config/punishments.yml`. Map the actual commands in each `server.yml` to `private`.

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

## Trading and payments

The first `scam-trading` step blocks `shops:trade` and `auction:sell` for three days. The second lasts 30 days and adds a temporary LuckPerms denial for `essentials.pay`. A permission denial affects plugins that check that node. Custom actions require the trading plugin to call [RestrictionService](./api).

When cases overlap, revoking one leaves other active restrictions in force.

After editing rules, run `tb reload`. Restart each game server after changing `server.yml`.
