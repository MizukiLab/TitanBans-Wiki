# Install on BungeeCord

You'll need the **BungeeCord JAR** on your proxy and the **Bukkit JAR** on each game server. Install the matching [LuckPerms](https://luckperms.net/download) plugin alongside each one.

## 1. Prepare the files

1. Unzip your TitanBans download for the JARs.
2. Choose a [BungeeCord example](./examples) or select **BungeeCord** in the [configuration builder](./builder). Use one shared [database](./databases). Keep **Player connection** for messaging unless you already use Redis or RabbitMQ.
3. Download `node.yml` and `server.yml` from that page. Set the listed environment variables on the proxy and **every game server** in your hosting panel.

## 2. Put each file in its folder

Stop the servers. Create any missing folders. If you already have TitanBans installed, [back up your files](./migration) before changing them.

| Where | File | Destination |
|---|---|---|
| Proxy | BungeeCord JAR from `proxy/` | `plugins/` |
| Proxy | `node.yml` | `plugins/TitanBans/` |
| Each game server | Bukkit JAR from `backend/` | `plugins/` |
| Each game server | `server.yml` | `plugins/TitanBansBukkit/` |

## 3. Use your server names

Leave the game servers stopped. Start the proxy once to create its files, then stop it. Open `plugins/TitanBans/config/network.yml`. Use the exact names listed under `servers` in `config.yml`. Put your lobby first in `fallback-servers` so players have somewhere to go if they can't enter a game server.

::: details Example for a lobby and a survival server
```yaml
network-id: main
default-locale: en_US
time-zone: UTC
groups:
  hubs: [lobby]
  survival: [survival-1]
fallback-servers: [lobby]
```
:::

Start the proxy, then the game servers. [Assign staff roles](./roles#grant) on the proxy.
