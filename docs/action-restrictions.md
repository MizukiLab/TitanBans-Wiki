<script setup>
import ClickRule from './.vitepress/theme/ClickRule.vue'
</script>

# Action restrictions

To protect animals while letting a player feed and shear them, select **Harming animals**. Select **PvP damage** as well to protect other players. The restriction starts when staff apply the rule to a player.

Each restriction has a case number. Staff can look up the reason, add a private note and [review an appeal](./appeals).

## Action rule builder {#builder}

- **Block an entire activity** with a checkbox. For example, **Dropping items** covers every material.
- **Limit a specific item** with a category button. To block dropping diamonds alone, leave **Dropping items** unchecked and choose **Items & chests → Drop** with the ID `diamond`.
- **Combine actions** by choosing a category again. Each selection applies independently for the same duration. Use separate rules if the restrictions should expire at different times.

The builder checks vanilla item, block and food IDs. Choose materials available on your server. After expanding combinations, each step can contain up to 128 actions and permission nodes in total.

<ClickRule />

## From the builder to the punishment menu {#apply}

Suppose you want to protect farm animals for 30 minutes after a first offense and for one day from the third offense within 30 days. Players should still be able to feed animals, shear sheep and fight monsters.

1. **Choose the action.** Select **Harming animals**. Leave **Animal interactions** unchecked to allow right-clicks.
2. **Set the duration.** Keep `30m` for the first step. Choose **Add escalation step**, set **From incident** to `3`, enter `1d` and keep the counting window at `30d`. The first two incidents carry a 30-minute restriction. The third and later incidents carry a one-day restriction. For a fixed penalty, keep only the first step.
3. **Name the rule.** Open **Rule, menu, scope and appeals**. Use `farm-protection` for the rule ID, **Farm protection** for the menu name, **Gameplay** for the category and **Harming farm animals** for the reason. Keep **Allow appeals** checked to let players [appeal the case](./appeals). Keep the default scope on a standalone server. Networks can target a [server or group](./scopes).
4. **Copy the two snippets separately.** In the [standalone server or proxy folder](./configuration), paste **Rule** under the existing `rules:` in `config/punishments.yml`, aligned with `chat-spam:`. Switch to **Menu text** and paste it under `rules:` in `locales/network/en_US.yml`. For [other languages](./ui), translate the menu name and reason while keeping the same ID.
5. **Give staff access.** Check the [role’s allowed rules, scopes and duration limit](./roles#limits). Run `tb reload` in the console. In game, use `/punish River farm-protection`, replacing `River` with the player’s name. The penalty starts when you confirm the preview.

::: details See both snippets for this example
Under `rules:` in `config/punishments.yml`

```yaml
  "farm-protection":
    category: gameplay
    reason: "Harming farm animals"
    scope: network
    appealable: true
    ladder-window: 30d
    ladder:
      1: restrict 30m (actions=[titanbans:animal-damage])
      3: restrict 1d (actions=[titanbans:animal-damage])
```

Under `rules:` in `locales/network/en_US.yml`

```yaml
  "farm-protection":
    name: "Farm protection"
    reason: "Harming farm animals"
```
:::

**The rule name sets no location boundary.** The example protects animals throughout the selected scope, including outside the farm. Choose a unique rule ID using lowercase letters, digits and hyphens. Keep it when renaming the menu entry to preserve [incident counts](./rules#ladder).

Custom durations accept values such as `1h30m` or `permanent`. The counting window needs a finite duration. In the builder, each step changes the duration of the same actions. To add more restrictions or switch to a ban at a later step, see [the Trade Scams example](#trade).

## Protect animals and players {#damage}

| Selection | Effect | Action ID |
| --- | --- | --- |
| Harming animals | Prevent damage to animals while allowing feeding | `titanbans:animal-damage` |
| PvP damage | Prevent damage to other players while allowing combat with mobs | `titanbans:pvp` |
| Animal interactions | Block right-clicks with either hand, even empty-handed. Select **Harming animals** separately to prevent attacks | `titanbans:animal-interact` |

Damage restrictions follow the target, including unarmed hits, tool changes and projectiles. They cover entity damage the server attributes to the restricted player. Environmental damage such as falls is unaffected. For ranged PvP alone, leave **PvP damage** unchecked and select **Player combat → Projectiles only**.

Animals include Bukkit animals such as cows, sheep, wolves and cats, plus fish, squid, dolphins and bats. Villagers are separate. Install a backend JAR that supports animal restrictions on each game server before using them.

## Redstone {#redstone}

| Goal | Choose in the builder |
| --- | --- |
| Stop players from expanding piston machines | Place → Piston, Sticky piston, Observer |
| Protect existing wiring | Break → Redstone wire, Repeater, Comparator |
| Prevent switching levers or changing repeater delays | Right-click → Lever, Repeater |

Placement and breaking use the **block in the world**. Redstone dust becomes `redstone_wire` when placed. In an inventory it is `redstone`. Wall and standing redstone torches also have separate IDs. Add other components such as `birch_button` under **More IDs**.

Right-clicking a lever uses `titanbans:block-interact/lever`. This leaves existing circuits running and still lets players step on pressure plates. To protect the lever itself, add **Break → Lever** as a second action.

## Animals and entities {#animals}

To leave other interactions available, keep **Animal interactions** unchecked and choose **Items on entities**. Selecting wheat stops a player from using wheat on cows and sheep. They can still harvest wheat. Selecting shears prevents right-click shearing while leaving leaf cutting available.

| Held items | Examples of affected interactions |
| --- | --- |
| Wheat, carrots, wheat seeds | Using food on cows, pigs or chickens |
| Bones, raw cod, raw salmon | Using these items on wolves or cats |
| Leads, name tags | Leashing or naming entities |
| Empty buckets | Milking cows and other bucket interactions with entities |

**You cannot single out one species.** Wheat generates `titanbans:right-click-entity/wheat`, which applies to every entity. It cannot distinguish feeding from breeding or other right-click uses. Empty hands, left-click attacks and automatic dispensers are unaffected.

## Restrict an item by mouse button {#clicks}

Select **Item clicks** and enter one or more vanilla material IDs, such as `wooden_axe`, separated by commas. Every selected button applies to every selected target. **Any target** covers air, blocks and entities. To block left-clicks on blocks and right-clicks on entities, add two separate actions.

| Block this action | Entry in `actions` |
| --- | --- |
| Left-click a block with a wooden axe | `titanbans:left-click-block/wooden_axe` |
| Right-click any target with a wooden axe | `titanbans:right-click/wooden_axe` |
| Right-click air with a snowball | `titanbans:right-click-air/snowball` |
| Right-click an entity with a stick | `titanbans:right-click-entity/stick` |

The check uses the vanilla material in the hand performing the action. Left-clicking an entity covers direct attack damage. Only events received by the server can be cancelled. Players may still see the swing animation, and plugins that ignore cancelled events may still act.

## Blocks, items and trading {#native}

Choose **Blocks** or **Items & chests**, pick an action and enter a vanilla ID. Both `diamond` and `minecraft:diamond` work. Separate multiple IDs with commas. **All materials** applies the selected action to every material.

| Activity | All materials | One material |
| --- | --- | --- |
| Breaking blocks | `titanbans:block-break` | `titanbans:block-break/diamond_ore` |
| Placing blocks | `titanbans:block-place` | `titanbans:block-place/piston` |
| Right-clicking blocks | Choose a block | `titanbans:block-interact/lever` |
| Picking up ground items | `titanbans:item-pickup` | `titanbans:item-pickup/gold_ingot` |
| Dropping items voluntarily | `titanbans:item-drop` | `titanbans:item-drop/diamond` |
| Taking items from chests | `titanbans:chest-withdraw` | `titanbans:chest-withdraw/diamond` |
| Eating or drinking | Choose an item | `titanbans:item-consume/golden_apple` |

**Protect community storage.** Choose **Items & chests → Take from chests** and enter `diamond, emerald`. Players can still deposit items and take other materials. This applies to single and double chests in the world. Barrels, ender chests and plugin storage are separate. A double-click that could collect restricted items from the chest is cancelled. If the chest has no matching stacks, you can still combine stacks in your own inventory. Ground pickups are separate.

**Pause villager trading.** Select **Villager trades** to block trading with villagers and wandering traders (`titanbans:villager-trade`). Plugin shops, auction houses and payments between players have [separate controls](#available).

## Combat, movement and writing {#more}

| Choose in the builder | Effect | Action ID |
| --- | --- | --- |
| Player combat → Melee only / Projectiles only | Block the selected type of damage against other players | `titanbans:pvp-melee` / `titanbans:pvp-projectile` |
| Movement & worlds → Use ender pearls | Block pearl launches and pearl teleports | `titanbans:ender-pearl` |
| Movement & worlds → Start gliding | Prevent new glides while letting players already gliding land normally | `titanbans:elytra` |
| Movement & worlds → Enter the Nether / Enter the End | Block travel into the chosen dimension | `titanbans:enter-nether` / `titanbans:enter-end` |
| Movement & worlds → Enter a named world | Match the exact world name, including case | `titanbans:world/event` |
| Signs & books → Edit signs | Block writing on new or existing signs | `titanbans:sign-write` |
| Signs & books → Edit or sign books / Sign books only | Block both changes or allow drafts while preventing signing | `titanbans:book-write` / `titanbans:book-sign` |

Replace `event` with your world name. World restrictions check cross-world teleports and portals. Players already there stay put, and login and respawn locations are unchanged. To disable PvP on an event server while allowing entry, select **PvP damage** and choose that [server as the scope](./scopes).

## Restrict a permission from another plugin {#available}

Select **Plugin permissions** and enter the LuckPerms nodes the plugin checks, such as `essentials.pay`. Separate multiple nodes with commas. Select **Villager trades** as well to make both restrictions expire with the same case.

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

[Revoke a valid penalty](./cases#corrections) to end it early. If the incident was recorded by mistake, void it so TitanBans can correct later penalties under the same rule and scope.
