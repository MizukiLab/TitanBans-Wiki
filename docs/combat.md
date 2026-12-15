# Combat & PvP

Choose **PvP damage** to stop a player from hurting others with empty hands, tools or projectiles. They can still fight mobs. For an archery incident, leave the broad option off and select **Projectiles only**.

| Selection | Effect | Action ID |
| --- | --- | --- |
| PvP damage | Prevent damage to other players while allowing combat with mobs | `titanbans:pvp` |
| Player combat → Melee only / Projectiles only | Block the selected type of damage against other players | `titanbans:pvp-melee` / `titanbans:pvp-projectile` |

Only damage the server attributes to that player is covered. Falls and other environmental damage are separate. To protect livestock too, add [Harming animals](./animals).

[Choose actions and duration](./action-restrictions#builder) · [Add the rule to the menu](./action-restrictions#apply)

## Example · Spawn camping {#example}

Within 30 days, the first incident pauses PvP for one hour. The second blocks PvP and pearls for seven days. The third brings a seven-day ban. Staff decide when to apply the rule. The name does not create a spawn region. The restrictions apply throughout the selected scope.

Add this under `rules:` in `config/punishments.yml`.

```yaml
  spawn-camping:
    category: gameplay
    reason: "Attacking newcomers at spawn"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1h (actions=[titanbans:pvp])
      2: restrict 7d (actions=[titanbans:pvp, titanbans:ender-pearl])
      3: ban 7d
```

Add the menu text under `rules:` in `locales/network/en_US.yml`.

```yaml
  spawn-camping:
    name: "Spawn camping"
    reason: "Attacking newcomers at spawn"
```

Run `tb reload` in the standalone or proxy console. To preview, replace `River` with a player who has joined and use `/punish River spawn-camping` with no extra reason. [Check staff access](./roles#limits) if the rule is missing.

On a network, `network` includes the lobby. To leave the lobby open, use the [Survival group setup](./recipes#teams).
