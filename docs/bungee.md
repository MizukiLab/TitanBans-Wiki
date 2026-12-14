# BungeeCord networks

Use this guide for a network with BungeeCord and Paper backends. Review [tested compatibility](./compatibility) before choosing platform builds.

First confirm that players can join and switch servers through BungeeCord. Record the names under `servers` in `config.yml`, for example `lobby` and `survival-1`.

## Proxy

1. Install LuckPerms for BungeeCord and the BungeeCord plugin JAR from the distribution's `proxy/` directory in the proxy's `plugins/`. Start once to generate files and stop.
2. Open `plugins/TitanBans/node.yml`. The default MongoDB replica set needs `TB_MONGO_URI`. Alternatively replace the full [database block](./databases).
3. Edit `config/network.yml` with your actual server names and fallback order. This example keeps the network ID `main`.

```yaml
network-id: main
default-locale: en_US
time-zone: UTC
groups:
  hubs: [lobby]
  survival: [survival-1]
fallback-servers: [lobby]
```

Start the proxy and run `titanbans setup` and `titanbans health` in its console. Resolve file or storage errors before starting backends.

## Each Paper backend

1. Install LuckPerms for Bukkit and the Bukkit plugin JAR from the distribution's `backend/` directory.
2. Create `plugins/TitanBansBukkit/` and copy `examples/network.yml` from the distribution into it as `server.yml`. Back up any existing file first.
3. Confirm `mode: network`. Match the proxy's `network-id`, `database` and `messaging` on every backend. Configure the environment for each process and start it.

## Verify delivery

After your test moderator joins, replace `Alex` and grant a role in the proxy console.

```text
lpb user Alex permission set titanbans.role.moderator true
```

Join the lobby through the proxy and [test a case](./first-case). Transfer while the case is active and check it again. If commands work but menus fail, check [messaging](./messaging).
