# Combining Restrictions

Use one case when all the limits should end together. Use separate rules when each action needs its own duration, reason or appeal.

## Example · Villager trades and payments {#example}

Pause villager trades and sending money for a day. TitanBans handles villagers directly. Outgoing payments require EssentialsX to check `essentials.pay` through LuckPerms. Replace the node if you use a different economy plugin.

Add this under `rules:` in `config/punishments.yml`.

```yaml
  market-timeout:
    category: economy
    reason: "Abusing trades and payments"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1d (actions=[titanbans:villager-trade], nodes=[essentials.pay])
```

Add the menu text under `rules:` in `locales/network/en_US.yml`.

```yaml
  market-timeout:
    name: "Trading suspension"
    reason: "Abusing trades and payments"
```

Run `tb reload` in the standalone or proxy console. To preview, replace `River` with a player who has joined and use `/punish River market-timeout` with no extra reason. [Check staff access](./roles#limits) if the rule is missing.

## How can a rule escalate? {#trade}

To change which actions apply at each step, edit the rule’s `ladder` in `config/punishments.yml`. The built-in **Trade Scams** rule counts incidents over 30 days. When staff select the rule in the [punishment menu](./first-case), they can see which step applies.

| Incident | Penalty |
| --- | --- |
| First | Suspend trading and auction listings for 3 days. The player can continue playing. |
| Second | Suspend both for 30 days and also block outgoing EssentialsX payments. |
| Third and later | Ban the player for 7 days. |

Trading and auction listings require plugins that check the corresponding actions. Payments use the EssentialsX permission through LuckPerms. [See the exact checks](./restrictions#trading).

To give an economy team access to just this rule, [limit its role](./roles#limits) and choose the [servers it covers](./scopes). Set the role’s duration limit with the 30-day step in mind. A staff member with a one-day limit cannot issue that step.

## What happens when restrictions overlap? {#overlap}

If one case blocks dropping all items and another blocks dropping diamonds, lifting the first lets the player drop other items. The diamond restriction continues until the second case ends.

Suppose one case blocks payments for a day and a second case suspends ranked play for a week. Tomorrow, the player can pay again if they normally have permission. The ranked suspension still has six days left.

If two active cases block **the same permission**, lifting just one leaves the other in force. When a case ends, TitanBans removes its own temporary denial. The player’s other permissions still apply.

[Revoke a valid penalty](./corrections) to end it early. If the incident was recorded by mistake, void it so TitanBans can correct later penalties under the same rule and scope.
