# Compatibility

For a single server, install TitanBans and LuckPerms on [Spigot, Paper or Folia](./standalone). For a network, install both plugins on the [Velocity](./velocity) or [BungeeCord](./bungee) proxy and on each game server.

## Server requirements

| Platform | Server version | Java |
| --- | --- | --- |
| Spigot | Minecraft 1.21.11 or later | 21 or later |
| Paper or Folia | Minecraft 1.21.7 or later | 21 or later |
| Velocity | 4.2.0 or later | 25 |
| BungeeCord | Compatible with API 1.21-R0.4 | 21 or later |

Spigot, Paper and Folia use the same Bukkit JAR from `backend/`. TitanBans detects the platform at startup.

Use LuckPerms with API 5.5 support. On Folia, choose a Folia-compatible build such as 5.5.96. Your server software may require a newer Java version than the plugin does.

## Player menus

Minecraft Java Edition 1.21.6 and later supports native dialogs. Older clients that can join the server receive chat prompts for supported actions.

## Bedrock players

TitanBans includes support for Geyser and Floodgate. Keep the same TitanBans JARs for both editions. See [where to install Geyser and how to enter Bedrock player names](./geyser).

## Storage and messaging

Single servers use SQLite by default. On a network, all servers must share the same [database](./databases). Use MySQL, PostgreSQL or a MongoDB replica set across machines. SQLite works when every server can open the same local file.

The default [messaging option](./messaging) uses the player connection. Redis and RabbitMQ are optional.
