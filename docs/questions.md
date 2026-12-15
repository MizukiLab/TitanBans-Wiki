# Frequently asked questions

## Can staff use a fixed ban without choosing the duration?

Yes. Give the role access to one rule with a single ban step and leave direct ban access unset. [Create a patrol role with a one-day ban](./fixed-ban).

## Do I need MySQL or Redis?

No. [Single servers](./quick-start) use a local SQLite file. Networks need shared storage, and the default [plugin messaging](./messaging) works without a broker.

## Does TitanBans go on my proxy or my game servers?

On a network, install it on both. The proxy handles moderation commands and transfers. Each game server applies chat and permission restrictions. [See which JAR goes where](./installation).

## Can helpers warn players without giving them /ban?

Yes. The default helper role can use selected [rules](./rules), including `abuse`, which starts with a warning. Later steps can include bans even when direct commands are unavailable. For warning-only access, allow only rules whose steps are warnings. [Manage roles](./roles).

## Can I undo a mistake?

Yes. Use [void](./cases) for a duplicate or the wrong player. Use revoke to end a valid penalty early. Only void removes the incident from ladder calculations.

## Can a banned player appeal?

Players who can join can open `/appeal` for eligible cases. If the ban prevents login, provide an external contact on your server website or ban screen. [Review appeals](./appeals).

## Why can someone still join after a server ban?

A ban scoped to Survival can leave the lobby available. [Compare scopes](./scopes) or [troubleshoot an unexpected result](./faq).

## Can I restrict just one chest or one animal species?

A [chest restriction](./containers) follows the player across the selected scope. You can choose the material, but you cannot select a chest by coordinates. [Animal restrictions](./animals) can target the interaction or the item in hand. They cannot single out a species.

## Why can’t the player drop anything after I selected diamonds?

An all-item restriction also covers diamonds. In [item restrictions](./items), leave the broad checkbox off. Check [other active cases](./combined#overlap) too.

## Do I need another plugin to restrict trading?

[Villager trades](./containers) work directly. For plugin shops, use the [permission the shop checks](./plugin-permissions) or a shop with [TitanBans integration](./restrictions#trading).
