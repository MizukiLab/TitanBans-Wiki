# Files and reloads

Edit rules where moderation runs. On standalone use `plugins/TitanBansBukkit/`. On a network edit the proxy plugin folder. Backends receive validated settings through the database. Match the generated folder's case on Linux.

[Download example files](./examples) or [customize your setup](./builder).

## Which file should I edit?

| File | Controls | Apply with |
|---|---|---|
| `server.yml` | Mode, database and chat enforcement on Paper | Restart Paper |
| `node.yml` | Proxy storage, messaging and shortcuts | Restart proxy |
| `config/network.yml` | Network groups, fallbacks and locale | `titanbans reload` |
| `config/roles.yml` | Staff and plugin roles | `titanbans reload` |
| `config/punishments.yml` | Categories, rules and ladders | `titanbans reload` |
| `config/ui/` · `locales/` | Notifications, screens and translations | `titanbans reload` |

## Apply a change

Back up first and change one section at a time. Indent YAML with spaces and use each top-level key once. Run `titanbans reload` for rules, roles and messages. Restart after editing `node.yml` or `server.yml`.
