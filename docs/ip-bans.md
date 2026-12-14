# IP bans

An IP ban blocks connections from a specific address across the network. Other players sharing that address can also lose access. To block just one player, use an [account ban](./commands#bans).

Using [Geyser or Floodgate](./geyser)? A gateway address can be shared by many players. TitanBans rejects bans by name for recognized Bedrock players with a local or private address.

::: warning Shared addresses
Check that your standalone server or proxy sees real client addresses first. A ban disconnects online players sharing the address and can affect other accounts. You cannot ban your own connection or the address of an online player who is protected or outside your authority. Protected accounts and those beyond the issuing role's reach are also exempt at login.
:::

## Choose one target

These are alternatives. Use just one ban command and keep the reference from the confirmation.

- `/tb banip River 1h Repeated spam`
- `/tb banip 192.0.2.10 7d Repeated violations`
- `/tb banip 2001:db8::1 permanent Repeated violations`

Use an online player name or an exact IPv4 or IPv6 address. Include a duration or `permanent` and a reason. Save the reference from the confirmation. Run `/tb unbanip <reference>` even after the player disconnects.

These commands require `network` scope and the usual `punishments.ban` or `punishments.revoke` action. Role duration limits apply. To enable the shortcuts on an existing installation, add `banip` and `unbanip` to `commands.shortcuts` and restart.

Use an online name to keep addresses out of command logs. Affected players can see the reason. IP bans are separate from account cases and survive `/unban`. Keep a full database backup because case exports exclude IP bans.

## Lift the ban

Run `/tb unbanip <reference>` using the saved reference, or supply the original address. To undo the IPv4 example, run `/tb unbanip 192.0.2.10`. Ask the player to reconnect. If they still cannot join, check for a separate [account ban](./cases).
