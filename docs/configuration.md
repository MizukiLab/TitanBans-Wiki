# Files and reloads

To change [staff access](./roles) or [penalties](./rules), open the folder for your setup. Use the exact capitalization shown.

| Setup | Folder for `config/` and `locales/` |
| --- | --- |
| Spigot, Paper or Folia without a proxy | `plugins/TitanBansBukkit/` |
| Velocity | `plugins/titanbans/` on the proxy |
| BungeeCord | `plugins/TitanBans/` on the proxy |

On a network, edit the rules once on the proxy. Each game server has its own `plugins/TitanBansBukkit/server.yml` for the database, messaging and chat settings.

[Download example files](./examples) or [customize your setup](./builder).

## Which file should I edit?

| File | Controls | Apply with |
|---|---|---|
| `server.yml` | Mode, database and chat enforcement on the game server | Restart the game server |
| `node.yml` | Proxy storage, messaging and shortcuts | Restart proxy |
| `config/network.yml` | Network groups, fallbacks and locale | `titanbans reload` |
| `config/roles.yml` | Staff and plugin roles | `titanbans reload` |
| `config/punishments.yml` | Categories, rules and ladders | `titanbans reload` |
| `config/ui/` · `locales/` | Notifications, screens and translations | `titanbans reload` |

## Apply a change

Back up first and change one section at a time. Indent YAML with spaces and use each top-level key once. Run `titanbans reload` for rules, roles and messages. Restart after editing `node.yml` or `server.yml`.

## Advanced settings {#advanced}

| Setting | Default | When to change it |
| --- | --- | --- |
| `login.database-failure-policy` | `deny` | Set this in the standalone server’s `server.yml` or the proxy’s `node.yml` and restart. If a ban check fails, new logins are refused even on upgrades with no policy set. Choosing `allow` may admit banned players during outages. Velocity checks again on transfers and by default keeps the player on the current server if the check fails. BungeeCord uses cached restrictions for transfers. |
| `workers.storage` | `2` | Storage threads in the game server’s `server.yml` or proxy’s `node.yml`. Keep the default for most installations |
| `timing.expiry-interval` | `30s` | Expiry event and notification interval in standalone `server.yml` or proxy `node.yml`. A shorter interval increases database queries. The case end time stays the same |
| `defaults.online-ban-action` | `move-to-fallback` | For scoped bans, `config/punishments.yml` defaults to trying `fallback-servers` in order. Choose `disconnect` to disconnect immediately |

Network bans always disconnect. Use `eviction=disconnect` or `eviction=move-to-fallback` on an [individual ban step](./rules#step-options) to override the default. Run `tb reload` for rule changes and restart each affected node for startup settings.
