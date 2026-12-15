<script setup>
import ClickRule from './.vitepress/theme/ClickRule.vue'
</script>

# Action restrictions

To protect animals while letting a player feed and shear them, select **Harming animals**. Select **PvP damage** as well to protect other players. The restriction starts when staff apply the rule to a player.

Each restriction has a case number. Staff can look up the reason, add a private note and [review an appeal](./appeals).

## Which action do you want to restrict?

- <span id="damage"></span>[Prevent player damage while keeping PvE open](./combat)
- <span id="animals"></span>[Protect farm animals or limit feeding and shearing](./animals)
- <span id="clicks"></span>[Choose an item, click, pickup or drop](./items)
- <span id="redstone"></span>[Protect wiring while allowing other building](./redstone)
- <span id="native"></span>[Limit withdrawals or villager trades](./containers)
- <span id="more"></span>[Restrict gliding, pearls or world entry](./movement)
- <span id="writing"></span>[Allow drafts while preventing signatures](./writing)
- <span id="available"></span>[Suspend ranked play or payments](./plugin-permissions)
- <span id="trade"></span>[Combine actions or escalate to a ban](./combined)
- <span id="overlap"></span>[Resolve overlapping restrictions](./combined#overlap)

[See the farm rule in game](./animals) or [choose a ready-made example](./recipes).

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

Custom durations accept values such as `1h30m` or `permanent`. The counting window needs a finite duration. In the builder, each step changes the duration of the same actions. To add more restrictions or switch to a ban at a later step, see [the Trade Scams example](./combined#trade).

For a ready-made rule and its menu text, [pick a scenario](./recipes).
