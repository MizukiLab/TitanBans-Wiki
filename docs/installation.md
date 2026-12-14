# Installation

Choose the guide that matches how players join your server. If they connect through a proxy, follow the proxy guide even if you have only one game server.

[Check server and Java requirements](./compatibility) · [Set up Geyser for Bedrock players](./geyser)

| Players join through | Put these in the proxy's `plugins/` | Put these in each game server's `plugins/` |
|---|---|---|
| [Spigot, Paper or Folia](./standalone) | No proxy | Bukkit JAR and LuckPerms for Bukkit |
| [Velocity](./velocity) | Velocity JAR and LuckPerms for Velocity | Bukkit JAR and LuckPerms for Bukkit |
| [BungeeCord](./bungee) | BungeeCord JAR and LuckPerms for BungeeCord | Bukkit JAR and LuckPerms for Bukkit |

You'll find the game plugin under `backend/` and both proxy plugins under `proxy/` in your download. Only networks need a proxy plugin. Choose the one that matches your proxy. Leave `examples/` outside the plugins folder.

After installation, [assign staff roles](./roles).

## Do I need a database?

A single server creates its own SQLite file. You can leave the default settings alone. On a network, the proxy and **every** game server need to read the same database.

- **One machine** — SQLite works if every process can open the same local file at the same absolute path.
- **Multiple machines** — choose MySQL, PostgreSQL or a MongoDB replica set. [Build your configuration](./builder) before starting the backends.

Plugin messaging is enough for menus. You can skip Redis and RabbitMQ unless you specifically want to use one of them.

## Already have records?

Read [backup and migration](./migration) first. Changing a database address won't move your history.
