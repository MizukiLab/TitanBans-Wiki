<script setup>
import Builder from './.vitepress/theme/Builder.vue'
</script>

# Configuration examples

For a new Paper or Folia server, [install the plugins](./quick-start) and keep the defaults. If you already have cases, [back up your data](./migration) before switching databases. Changing the connection alone leaves your records in the old database.

Looking for staff policies? See [a fixed one-day ban](./fixed-ban), [a warning followed by a mute](./custom-rule) or [two chat spam examples](#spam).

## Pick your setup

Expand one example to see the file paths and downloads. On a network, put `node.yml` on the proxy and the same `server.yml` on every game server. All examples use `network-id: main`. If you already use a different ID, keep it in every file.

::: details Paper or Folia · SQLite (default)

<Builder preset="single" database="sqlite" messaging="plugin-message" />

:::

::: details Single server · MySQL from your hosting provider

<Builder preset="single" database="mysql" messaging="plugin-message" />

:::

::: details Velocity · One machine with a shared SQLite file
Menus use the player connection. You can skip Redis and RabbitMQ.

<Builder preset="Velocity" database="sqlite" messaging="plugin-message" />

:::

::: details Velocity · MySQL across multiple machines
Menus use the player connection. You can skip Redis and RabbitMQ.

<Builder preset="Velocity" database="mysql" messaging="plugin-message" />

:::

::: details BungeeCord · PostgreSQL and Redis

<Builder preset="BungeeCord" database="postgresql" messaging="redis" />

:::

::: details Velocity · MongoDB replica set and RabbitMQ

<Builder preset="Velocity" database="mongodb" messaging="rabbitmq" />

:::

For other combinations, use the [configuration builder](./builder). Restart after changing these files. For [Velocity](./velocity) or [BungeeCord](./bungee), enter your server names and start the proxy first.

## Change the chat spam penalty {#spam}

Open [`config/punishments.yml`](./configuration) on the single server or proxy. Under `rules` → `chat-spam`, replace only the `ladder` block with **one** example below. Keep the indentation, category, reason and other rules. The numbers count incidents in the last 30 days by default.

### Warn first

The first incident gets a warning, the second a ten-minute mute and the third or later a one-hour mute.

```yaml
    ladder:
      1: warn
      2: mute 10m
      3: mute 1h
```

### Mute immediately

Mute for one hour the first time, six hours the second time and one day from the third time on.

```yaml
    ladder:
      1: mute 1h
      2: mute 6h
      3: mute 1d
```

Save and run `titanbans reload` in the same server’s console. Staff [duration limits](./roles) still apply. To see the next penalty without issuing it, use `/tb ladder status River chat-spam` in game with the player's name. [How escalation works](./rules)
