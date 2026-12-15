# Chests & Trading

| Activity | All materials | One material |
| --- | --- | --- |
| Taking items from chests | `titanbans:chest-withdraw` | `titanbans:chest-withdraw/diamond` |

**Protect community storage.** Choose **Items & chests → Take from chests** and enter `diamond, emerald`. Players can still deposit items and take other materials. This applies to single and double chests in the world. Barrels, ender chests and plugin storage are separate. A double-click that could collect restricted items from the chest is cancelled. If the chest has no matching stacks, you can still combine stacks in your own inventory. Ground pickups are separate.

**Pause villager trading.** Select **Villager trades** to block trading with villagers and wandering traders (`titanbans:villager-trade`). Plugin shops, auction houses and payments between players have [separate controls](./plugin-permissions).

[Choose actions and duration](./action-restrictions#builder) · [Add the rule to the menu](./action-restrictions#apply)

## Example · Shared storage {#example}

For one day, the player can return diamonds and withdraw other materials. This covers every ordinary chest in scope, including private chests.

Add this under `rules:` in `config/punishments.yml`.

```yaml
  shared-storage:
    category: gameplay
    reason: "Taking diamonds from shared storage"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1d (actions=[titanbans:chest-withdraw/diamond])
```

Add the menu text under `rules:` in `locales/network/en_US.yml`.

```yaml
  shared-storage:
    name: "Shared storage"
    reason: "Taking diamonds from shared storage"
```

Run `tb reload` in the standalone or proxy console. To preview, replace `River` with a player who has joined and use `/punish River shared-storage` with no extra reason. [Check staff access](./roles#limits) if the rule is missing.
