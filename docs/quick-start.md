# Quick start

If players join through a proxy, go to [Velocity](./velocity) or [BungeeCord](./bungee), even if you only have one game server. For a single Spigot, Paper or Folia server, follow the steps below.

## 1. Install two plugins

1. Stop the server and unzip the TitanBans download.
2. Put the Bukkit JAR from `backend/` and [LuckPerms for Bukkit](https://luckperms.net/download) in the server’s `plugins/` folder. On Folia, choose a [compatible LuckPerms build](./compatibility).
3. Start the server. TitanBans creates its own SQLite database and rules. Leave `proxy/` and `examples/` in the download.

Have Bedrock players? See [Geyser & Floodgate](./geyser) for plugin placement and player names.

## 2. Choose a staff role

Use **helper** for someone who should follow preset rules for chat spam and abuse. Use **moderator** if they should also choose their own ban or mute durations up to 30 days. [Compare all three roles](./roles).

In your **server console**, run **one** line for the role you want. Replace `Alex` with the staff member’s Minecraft name. Leave off the slash.

| Role | Console command |
| --- | --- |
| Helper | `lp user Alex permission set titanbans.role.helper true` |
| Moderator | `lp user Alex permission set titanbans.role.moderator true` |

## 3. Open the menu in game

The person you authorized can now open the menu. In **Minecraft chat**, include the slash. Replace `River` with a regular player who has joined your server.

```text
/punish River
```

Choose **Conduct → Chat Spam** to see the proposed mute. The first incident gets 30 minutes. The third within 30 days gets 6 hours. Choose **Confirm** to apply it. **Cancel** leaves the player’s record unchanged. [See the menu with screenshots](./first-case) or [look up a player](./cases).

The default rules are ready to use. To adapt them later, see [rule examples](./recipes).
