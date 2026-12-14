# Quick start

Install TitanBans on a fresh Paper server and verify a mute with two test accounts. The default configuration includes SQLite, staff roles and punishment rules.

::: tip Running a proxy?
Follow the [Velocity](./velocity) or [BungeeCord](./bungee) guide. Unsure which one to use? [Compare deployments](./overview).
:::

## 1. Install the plugins

Start with a supported [Paper](https://papermc.io/downloads/paper) installation. Review the [compatibility table](./compatibility) for tested Minecraft and Java combinations. Download [LuckPerms](https://luckperms.net/download) for Bukkit and extract the distribution archive supplied with TitanBans.

Stop the server. Copy LuckPerms and the Bukkit plugin JAR from the distribution's `backend/` directory into the server's `plugins/` folder. Leave the `proxy/` JARs out of this server.

## 2. Check startup

Start the server. Wait for `Done`, then enter each line in the **server console**.

```text
titanbans setup
titanbans health
```

Check the storage and configuration results. A fresh installation creates `plugins/TitanBansBukkit/server.yml` with `mode: standalone`. If you see a MongoDB connection attempt, see [troubleshooting](./faq).

## 3. Assign a moderator

Join with two accounts. In this example `Alex` is the moderator and `River` is the test player. Substitute real names and run this in the **console**.

```text
lp user Alex permission set titanbans.role.moderator true
```

## 4. Test a mute

First send a message as River and check Alex can see it. Then run these commands **in game** as Alex.

```text
/titanbans mute River 5m network Chat test
/titanbans check River
```

When River tries again, they should see a mute notice. Alex should receive no message.

## 5. Revoke and verify

```text
/titanbans unmute River Test complete
/titanbans history River
```

Check that chat works again and the case remains in history. Open `/punish River` to preview the rule menu and cancel without issuing another case.

![River’s moderation menu with three rule categories and a Cancel button](/images/en/menu.webp)

The book, emerald and sword open Conduct, Economy and Gameplay. Choose **Cancel** at the bottom to close the menu.

## Next steps

- [Customize the mute ladder](./rules)
- [Assign staff permissions](./roles)
- [Browse commands](./commands)
