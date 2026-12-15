# Building & Redstone

In the [action rule builder](./action-restrictions#builder), select an operation and a block. A player who cannot place pistons can still place stone.

| Activity | All materials | One material |
| --- | --- | --- |
| Breaking blocks | `titanbans:block-break` | `titanbans:block-break/diamond_ore` |
| Placing blocks | `titanbans:block-place` | `titanbans:block-place/piston` |
| Right-clicking blocks | Choose a block | `titanbans:block-interact/lever` |

## Redstone {#redstone}

| Goal | Choose in the builder |
| --- | --- |
| Stop players from expanding piston machines | Place → Piston, Sticky piston, Observer |
| Protect existing wiring | Break → Redstone wire, Repeater, Comparator |
| Prevent switching levers or changing repeater delays | Right-click → Lever, Repeater |

Placement and breaking use the **block in the world**. Redstone dust becomes `redstone_wire` when placed. In an inventory it is `redstone`. Wall and standing redstone torches also have separate IDs. Add other components such as `birch_button` under **More IDs**.

Right-clicking a lever uses `titanbans:block-interact/lever`. This leaves existing circuits running and still lets players step on pressure plates. To protect the lever itself, add **Break → Lever** as a second action.

[Choose actions and duration](./action-restrictions#builder) · [Add the rule to the menu](./action-restrictions#apply)

## Example · Protect an existing circuit {#example}

Prevent breaking redstone wire, flipping levers and changing repeater delays. These limits apply across the scope, including other builds. Existing circuits can still run.

Add this under `rules:` in `config/punishments.yml`.

```yaml
  circuit-damage:
    category: gameplay
    reason: "Tampering with circuits"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1d (actions=[titanbans:block-break/redstone_wire, titanbans:block-interact/lever, titanbans:block-interact/repeater])
```

Add the menu text under `rules:` in `locales/network/en_US.yml`.

```yaml
  circuit-damage:
    name: "Circuit protection"
    reason: "Tampering with circuits"
```

Run `tb reload` in the standalone or proxy console. To preview, replace `River` with a player who has joined and use `/punish River circuit-damage` with no extra reason. [Check staff access](./roles#limits) if the rule is missing.
