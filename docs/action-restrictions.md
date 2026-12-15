<script setup>
import ClickRule from './.vitepress/theme/ClickRule.vue'
</script>

# Action restrictions

You can stop a player from chopping logs with a wooden axe while still allowing them to strip bark or switch to an iron axe. TitanBans handles Minecraft actions directly. Other plugins can also provide separate permissions for their features.

The restriction is a punishment with a case number. Staff can look up the reason, add a private note and [review an appeal](./appeals) if the rule allows it.

## Restrict an item by mouse button {#clicks}

Enter a vanilla material such as `wooden_axe`. Select one or both buttons to block, then choose a target. **Any target** covers air, blocks and entities.

<ClickRule />

1. Paste the snippet under the existing `rules:` in `config/punishments.yml` on your standalone server or proxy, aligned with `chat-spam:`. Use a unique ID for each new rule.
2. [Name the menu entry](./ui), [grant rule access](./roles#limits) and run `tb reload` in the console.
3. Preview with `/punish River tool-misuse`. Substitute your player and rule ID. Check the result before confirming.

| Block this action | Entry in `actions` |
| --- | --- |
| Left-click a block with a wooden axe | `titanbans:left-click-block/wooden_axe` |
| Right-click any target with a wooden axe | `titanbans:right-click/wooden_axe` |
| Right-click air with a snowball | `titanbans:right-click-air/snowball` |
| Right-click an entity with a stick | `titanbans:right-click-entity/stick` |

The check uses the vanilla material in the hand performing the action. Left-clicking an entity covers direct attack damage. Only events received by the server can be cancelled. Players may still see the swing animation, and plugins that ignore cancelled events may still act.

## Other Minecraft actions {#native}

Combine actions in one step. For example, `1: restrict 1h (actions=[titanbans:block-place/repeater, titanbans:block-place/piston])` prevents placing repeaters and pistons while leaving other blocks available.

| Action | ID |
| --- | --- |
| Damage players, melee only or projectile only | `titanbans:pvp`, `titanbans:pvp-melee`, `titanbans:pvp-projectile` |
| Throw or teleport with pearls, start gliding | `titanbans:ender-pearl`, `titanbans:elytra` |
| Edit signs, edit or sign books, sign books only | `titanbans:sign-write`, `titanbans:book-write`, `titanbans:book-sign` |
| Trade with villagers and wandering traders | `titanbans:villager-trade` |
| Enter the End, Nether or a named world | `titanbans:enter-end`, `titanbans:enter-nether`, `titanbans:world/event` |
| Break, place or right-click a specific block | `titanbans:block-break/diamond_ore`, `titanbans:block-place/piston`, `titanbans:block-interact/lever` |
| Consume a specific food | `titanbans:item-consume/golden_apple` |
| Pick up, drop or withdraw a specific item from a physical chest | `titanbans:item-pickup/gold_ingot`, `titanbans:item-drop/diamond`, `titanbans:chest-withdraw/diamond` |

For breaking, placing, pickup, drop and chest withdrawals, omit the slash and material to restrict all types. Chest deposits remain available. Replace `event` with the exact world name. World restrictions check cross-world teleports and portals. Players already there stay put. On a network, update every backend JAR first.

## Restrict a permission from another plugin {#available}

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
