# Quick start

If players join through a proxy, go to [Velocity](./velocity) or [BungeeCord](./bungee), even if you only have one game server. For a single Paper or Folia server, follow the steps below.

## 1. Install two plugins

1. Stop the server and unzip the TitanBans download.
2. Put the Bukkit JAR from `backend/` and [LuckPerms for Bukkit](https://luckperms.net/download) in the server’s `plugins/` folder. On Folia, choose a [compatible LuckPerms build](./compatibility).
3. Start the server. TitanBans creates its own SQLite database and rules. Leave `proxy/` and `examples/` in the download.

Have Bedrock players? See [Geyser & Floodgate](./geyser) for plugin placement and player names.

## 2. Give yourself access

Run this command in the **server console** (usually in your hosting panel). Replace `Alex` with your Minecraft name. Leave off the slash.

```text
lp user Alex permission set titanbans.role.moderator true
```

This grants the [moderator role](./roles#grant). It allows temporary bans and mutes for up to 30 days. To void cases or manage settings, replace `moderator` with `administrator` in the command.

## 3. Open the menu in game

In **Minecraft chat**, include the slash. Replace `River` with a regular player who has joined your server.

```text
/punish River
```

Choose **Conduct → Chat Spam** to see the proposed penalty. **Cancel** leaves the player’s record unchanged. [See the menu with screenshots](./first-case) or [look up a player](./cases).
