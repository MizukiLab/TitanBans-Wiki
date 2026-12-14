# Choose a deployment

TitanBans 1.0.0 records warnings, kicks, mutes, bans and restrictions as cases. Each case has a seven-character code that both players and staff can use during review.

## Which files go where?

Extract the distribution and follow one route. Paths in the table start at the extracted folder.

| Deployment | Proxy | Each game server |
|---|---|---|
| [Standalone](./standalone) | None | Bukkit JAR from `backend/` |
| [Velocity](./velocity) | Velocity JAR from `proxy/` | Same Bukkit JAR |
| [BungeeCord](./bungee) | Bungee JAR from `proxy/` | Same Bukkit JAR |

Install LuckPerms wherever you install TitanBans. Developers use `api/` for compilation. The `examples/` directory contains configuration templates.

## Where does the data live?

- **Standalone** handles commands and logins locally and defaults to SQLite.
- **Networks** use one proxy to publish rules, execute moderation commands and check transfers. Each backend reads the shared database directly and enforces chat, command and permission restrictions.
- Menus and dialogs travel over the player connection by default. Redis and RabbitMQ require separate services only when selected.

Check [compatibility](./compatibility) first. If you already have case history, read the [migration guide](./migration).
