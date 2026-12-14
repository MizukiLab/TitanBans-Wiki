# Shadow punishments

A shadow mute lets a player see their own chat while other players receive nothing. A shadow ban or kick shows a generic connection message. Use a [regular mute](./commands#mutes) when you want the player to understand the reason and appeal.

## Apply a shadow mute

```text
/tb mute River 5m --shadow Repeated spam
```

You'll need the usual mute permission plus `punishments.shadow` and `lookup.shadow`. The menu also offers a shadow toggle for roles with both actions.

## Who can see it?

The case stays out of the player's history and appeal menu. Staff with shadow access can find it in `/tb history River`. Shadow rule cases still count toward escalation. Keep details in staff channels.

To lift the mute early, replace the code in `/tb case 7AB2CDE revoke Early release` with the one from history. For a mistake, see [voiding a case](./cases).
