# Choose a deployment

TitanBans records warnings, kicks, mutes, bans and restrictions as cases. Each case has a seven-character code that both players and staff can use during review.

## Which files go where?

Extract the distribution and follow one route. Paths in the table start at the extracted folder.

| Deployment | Proxy | Each game server |
|---|---|---|
| [Standalone](./standalone) | None | Bukkit JAR from `backend/` |
| [Velocity](./velocity) | Velocity JAR from `proxy/` | Same Bukkit JAR |
| [BungeeCord](./bungee) | Bungee JAR from `proxy/` | Same Bukkit JAR |

Install LuckPerms wherever you install TitanBans. For integration dependencies see the [Java API guide](./api). The `examples/` directory contains configuration templates.

## Where does the data live?

- **Standalone** handles commands and logins locally and defaults to SQLite.
- **Networks** use one proxy to publish rules, execute moderation commands and check transfers. Each backend reads the shared database directly and enforces chat, command and permission restrictions.
- Menus and dialogs travel over the player connection by default. Redis and RabbitMQ require separate services only when selected.

Check [compatibility](./compatibility) first. If you already have case history, read the [migration guide](./migration).

## Plan a network

For a lobby and a survival server, run one proxy and install the Bukkit plugin on both backends. Match `network-id`, storage and messaging on all three processes. Register `lobby` and `survival-1` under those exact names on the proxy and in the TitanBans groups. Pick a shared database server if the backends run on different machines. [Check which files belong to each process](./configuration).
