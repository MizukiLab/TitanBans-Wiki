# Quick start

Running a single Paper or Folia server? TitanBans comes with a local SQLite database and ready-to-use rules. You can leave the configuration files alone.

Using a proxy? Follow the [Velocity](./velocity) or [BungeeCord](./bungee) instructions instead.

## Install TitanBans

1. Stop your server and unzip your TitanBans download.
2. Put the Bukkit JAR from `backend/` in `plugins/` alongside [LuckPerms for Bukkit](https://luckperms.net/download). On Folia, choose a [compatible LuckPerms build](./compatibility).
3. Start your server. **You're ready to go.**

## Give your team access

In the server console, run this command with your moderator's Minecraft name in place of `Alex`.

```text
lp user Alex permission set titanbans.role.moderator true
```

Replace `River` with the player you want to manage. Moderators can open the [punishment menu](./first-case) with `/punish River` or use `/tb history River` to [review past cases](./cases). Want helpers to use only a few rules? [Choose a staff role](./roles).
