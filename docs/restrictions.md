# Chat, permission and trading restrictions

A mute blocks public chat by default. You can also include private messages or use a separate rule to limit trading and payments.

To suspend ranked play alone or see how overlapping penalties work, start with [action restrictions](./action-restrictions).

## Why can a muted player still use /msg? {#channels}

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

## Trading and payments {#trading}

The first `scam-trading` step blocks `shops:trade` and `auction:sell` for three days. The second lasts 30 days and adds a temporary LuckPerms denial for `essentials.pay`. A permission denial affects plugins that check that node. Custom actions require the trading plugin to call [RestrictionService](./api).

When cases overlap, revoking one leaves other active restrictions in force.

After editing rules, run `tb reload`. Restart each game server after changing `server.yml`.

## Suspend a permission without banning the player {#permissions}

Find the permission your other plugin checks. For example, EssentialsX uses `essentials.pay` for payments. Add this example under `rules:` in `config/punishments.yml`, alongside `chat-spam`.

```yaml
  payment-abuse:
    category: economy
    reason: "Payment abuse"
    scope: network
    ladder:
      1: restrict 1d (nodes=[essentials.pay])
```

Run `tb reload` on the standalone server or proxy. With an authorized role, preview `/punish River payment-abuse`. If confirmed, the player keeps playing but loses payment access for a day. [Give the rule a menu label](./fixed-ban) or [limit it to a server group](./scopes).

![Staff chat after a one-day payment restriction with links to add a note, view the case or undo it](/images/en/case-notice.webp)

## What else can I pause? {#examples}

For an EssentialsX server, replace the first step of the example above with **one** of these lines. Use the permission checked by your installed plugin.

| Goal | First step |
|---|---|
| Stop outgoing teleport requests for 15 minutes | `1: restrict 15m (nodes=[essentials.tpa])` |
| Pause kit claims for an hour | `1: restrict 1h (nodes=[essentials.kit])` |
| Prevent enabling flight for a day | `1: restrict 1d (nodes=[essentials.fly])` |
| Stop new home locations for six hours | `1: restrict 6h (nodes=[essentials.sethome])` |

These restrictions take effect when the plugin checks the permission. Existing homes stay in place. A player already flying may keep flying until the plugin checks again. For auctions, use the permission for listing an item if your plugin offers one, or use the integrated trade actions described above.

To suspend several permissions, use `nodes=[essentials.pay, essentials.tpa]`. For kits, check the kit plugin’s permissions, such as `essentials.kit`. The denial only affects operations that check those nodes. TitanBans removes its own temporary denial when the case ends. Other restrictions and the player’s original permissions still apply.
