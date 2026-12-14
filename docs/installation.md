# Where do I install TitanBans?

If players connect directly to Paper or Folia, follow the [single-server guide](./standalone). If players connect through a proxy, use the guide for that proxy. Check [compatibility](./compatibility) before choosing a build.

Bedrock players can join either setup. [Where to install Geyser and Floodgate](./geyser).

| Players join through | Put these in the proxy's `plugins/` | Put these in each game server's `plugins/` |
|---|---|---|
| [Paper or Folia](./standalone) | No proxy | Bukkit JAR and LuckPerms for Bukkit |
| [Velocity](./velocity) | Velocity JAR and LuckPerms for Velocity | Bukkit JAR and LuckPerms for Bukkit |
| [BungeeCord](./bungee) | BungeeCord JAR and LuckPerms for BungeeCord | Bukkit JAR and LuckPerms for Bukkit |

You'll find the game plugin under `backend/` and both proxy plugins under `proxy/` in your download. Use one proxy plugin. Leave `examples/` outside the plugins folder.

Follow only the guide for the platform you use. After installation, [assign staff roles](./roles).

## Do I need a database?

A single server creates its own SQLite file. You can leave the default settings alone. On a network, the proxy and **every** game server need to read the same database.

- **One machine** — SQLite works if every process can open the same local file at the same absolute path.
- **Multiple machines** — choose MySQL, PostgreSQL or a MongoDB replica set. [Build your configuration](./builder) before starting the backends.

Plugin messaging is enough for menus. You can skip Redis and RabbitMQ unless you specifically want to use one of them.

## Already have records?

Read [backup and migration](./migration) first. Changing a database address won't move your history.
