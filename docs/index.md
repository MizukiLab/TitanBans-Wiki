---
pageClass: wiki-guide
---

# TitanBans Wiki

TitanBans is a Minecraft plugin for managing warnings, mutes, bans and player appeals. The [introduction](./overview) explains how rules and case records work.

## Installation

Choose the guide that matches how players join your server.

- **Paper or Folia** — Follow the [quick start](./quick-start) for a single server. The default setup uses a local SQLite file.
- **Velocity or BungeeCord** — Follow the [Velocity](./velocity) or [BungeeCord](./bungee) guide. Install TitanBans on the proxy and each game server.

See [compatibility](./compatibility) for supported Minecraft and Java versions.

## Common commands

First, [assign a staff role](./roles#grant). In the examples below, replace `River` with the player's name.

| Command | What it does |
| --- | --- |
| `/punish River` | Open the [punishment menu](./first-case) |
| `/tb history River` | Show the player's [case history](./cases) |
| `/tb check River` | Show active restrictions |
| `/tb appeals` | Open the [appeal queue](./appeals) |

The [command reference](./commands) covers [bans and unbans](./commands#bans), [mutes](./commands#mutes) and [durations](./commands#flags).

## Help

Check the [FAQ](./questions) for common questions. If a command fails or the plugin won't start, follow the [troubleshooting guide](./faq) or [get help](./support).
