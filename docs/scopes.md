# Scopes and restrictions

## Where does a restriction apply?

| Scope | Applies to |
|---|---|
| `network` | Entire network or the whole standalone server |
| `group:survival` | Members of survival in `config/network.yml` |
| `server:survival-1` | The named backend registered on the proxy |

Standalone supports only `network`. On a network allow the relevant scope in `limits.scopes.include` and compare the results at two locations.

```text
/titanbans mute River 10m group:survival Chat test
/titanbans check River survival-1
/titanbans check River lobby
```

Network bans disconnect the player. Local bans default to trying eligible servers in `fallback-servers` order and disconnecting if transfer fails.

## Should a mute include private messages?

The default mute targets `public`. For rules covering private messages too, set `defaults.mute-channels` to `[public, private]`. Map the actual commands in each `server.yml` to `private`.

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
