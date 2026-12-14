# Scopes and restrictions

## Where does a restriction apply?

| Scope | Applies to |
|---|---|
| `network` | Entire network or the whole standalone server |
| `group:survival` | Members of survival in `config/network.yml` |
| `server:survival-1` | The named backend registered on the proxy |

Standalone supports only `network`. On a network allow the relevant scope in `limits.scopes.include` and compare the results at two locations.

```text
/titanbans mute River 10m group:survival Repeated spam
/titanbans check River survival-1
/titanbans check River lobby
```

Network bans disconnect the player. Local bans default to trying eligible servers in `fallback-servers` order and disconnecting if transfer fails.


A player can still use private chat or a shop if the rule only covers public chat. [Configure chat and trading restrictions](./restrictions).
