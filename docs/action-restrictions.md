# Action restrictions

A player keeps leaving ranked matches early. You want to suspend ranked play for a week while they can still practice with friends. If your minigame plugin checks a separate permission for ranked play, TitanBans can suspend that permission for seven days.

The restriction is a punishment with a case number. Staff can look up the reason, add a private note and [review an appeal](./appeals) if the rule allows it.

## What can I restrict today? {#available}

Start with the plugin that handles the action. Check its permissions list to see whether it checks the two activities separately. If a single permission controls both, suspending it affects both.

| Pause this activity | Leave this available |
| --- | --- |
| Joining ranked matches | Casual matches and practice |
| Listing items at auction | Buying and bidding |
| Sending payments | Receiving money |
| Inviting guild members | Guild chat and existing membership |
| Sending teleport requests | Accepting incoming requests |
| Setting new homes | Returning to saved homes |

For a complete example, follow [Suspend a payment permission for one day](./restrictions#permissions). Replace the payment permission with the one your plugin checks. The restriction takes effect the next time the plugin checks access.

**What if the plugin has no separate permission?** Some shops check TitanBans directly before completing a trade. Ask the plugin author whether it supports [TitanBans action checks](./api). For chat, you can [mute specific channels](./restrictions#channels) directly.

## How can a rule escalate? {#trade}

The built-in **Trade Scams** rule counts incidents over 30 days. When staff select the rule in the [punishment menu](./first-case), they can see which step applies.

| Incident | Penalty |
| --- | --- |
| First | Suspend trading and auction listings for 3 days. The player can continue playing. |
| Second | Suspend both for 30 days and also block outgoing EssentialsX payments. |
| Third and later | Ban the player for 7 days. |

Trading and auction listings require plugins that check the corresponding actions. Payments use the EssentialsX permission through LuckPerms. [See the exact checks](./restrictions#trading).

To give an economy team access to just this rule, [limit its role](./roles#limits) and choose the [servers it covers](./scopes). Set the role’s duration limit with the 30-day step in mind. A staff member with a one-day limit cannot issue that step.

## What happens when restrictions overlap? {#overlap}

Suppose one case blocks payments for a day and a second case suspends ranked play for a week. Tomorrow, the player can pay again if they normally have permission. The ranked suspension still has six days left.

If two active cases block **the same permission**, lifting just one leaves the other in force. When a case ends, TitanBans removes its own temporary denial. The player’s other permissions still apply.

[Revoke a valid penalty](./cases#corrections) to end it early. If the incident was recorded by mistake, void it so TitanBans can correct later penalties under the same rule and scope.

## Minecraft action preview {#preview}

These examples show how upcoming built-in restrictions would work. They are not available as built-in settings yet. For options available today, see [permission and trading restrictions](./restrictions).

| Situation | What the restriction would do |
| --- | --- |
| A player camps the spawn point | Block damage to other players while allowing combat against mobs. |
| Someone abuses ender pearls during an event | Disable pearl use or elytra gliding separately and leave other travel available. |
| Advertising moves from chat to signs or books | Limit writing on signs or in books while leaving normal chat open. |
| A player exploits villager trades | Pause villager trading while keeping player shops open. |
| A player disrupts an event in the End | Block entry to the End while keeping the Overworld accessible. |
| A redstone build repeatedly causes problems | Restrict repeater placement while allowing ordinary building. |
| A builder breaks other players’ work | Block breaking blocks while allowing placement. |
| Items go missing from shared chests | Allow deposits while blocking withdrawals. |

For example, a server could handle spawn camping with an hour away from PvP, then seven days away from PvP, then a seven-day ban for a third incident within 30 days. Players could still build and fight mobs during the first two penalties.
