# Compatibility

The live results and screenshots below refer to builds tested before the rename to TitanBans.

## Runtime requirements

| Component | Declared for 1.0.0 |
|---|---|
| Paper / Folia | Minecraft 1.21.7+ · Java 21+ |
| Velocity | 4.2.0+ · Java 25 |
| BungeeCord | API 1.21-R0.4 · Java 21+ |
| LuckPerms | 5.5 API |
| Native Minecraft dialogs | Client protocol 771 (1.21.6) or newer |

The protocol cutoff selects the interaction style. Older clients can use chat prompts if they can connect. The Paper build API is 1.21.11. Test the exact client when using protocol translators.

## Tested combinations

| Platform | Environment and checks |
|---|---|
| Paper 1.21.7 #32 / 1.21.11 #133 | Java 21, LuckPerms 5.5.17, SQLite. Standalone startup, console commands and dialog construction |
| Velocity 4.2.0 #30 | Two Paper backends, transfers, plugin messaging, Redis 5.0.14.1 and permission recovery |
| BungeeCord 26.1 #2118 | RabbitMQ 4.1.4, menus, warning acknowledgement and appeal review |
| Folia 1.21.11 #14 | LuckPerms 5.5.96, standalone bans, mutes, reconnects and permission restrictions |

The last three runs used Java 25, SQLite and automated 1.21.11 protocol clients. Both proxies used LuckPerms 5.5.95 and Paper 1.21.11 #133. The guide also shows screenshots from the Minecraft Java 1.21.11 client on Paper build 133. Intermediate versions, protocol translators and production load remain unverified.

::: warning Folia
Folia refuses LuckPerms 5.5.17. Use a build with Folia support such as 5.5.96.
:::

## Storage tests

Storage tests covered SQLite 3.50.3, MySQL 8.3.0, PostgreSQL 16.6 and MongoDB 7.0.8. Live player tests used SQLite.
