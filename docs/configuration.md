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
