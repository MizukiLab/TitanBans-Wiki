# Items & Interactions

In the [action rule builder](./action-restrictions#builder), select **Item clicks** and enter one or more vanilla material IDs, such as `wooden_axe`, separated by commas. Every selected button applies to every selected target. **Any target** covers air, blocks and entities. To block left-clicks on blocks and right-clicks on entities, add two separate actions.

| Block this action | Entry in `actions` |
| --- | --- |
| Left-click a block with a wooden axe | `titanbans:left-click-block/wooden_axe` |
| Right-click any target with a wooden axe | `titanbans:right-click/wooden_axe` |
| Right-click air with a snowball | `titanbans:right-click-air/snowball` |
| Right-click an entity with a stick | `titanbans:right-click-entity/stick` |

The check uses the vanilla material in the hand performing the action. Left-clicking an entity covers direct attack damage. Only events received by the server can be cancelled. Players may still see the swing animation, and plugins that ignore cancelled events may still act.

## Pickups, drops and consumables

Choose **Blocks** or **Items & chests**, pick an action and enter a vanilla ID. Both `diamond` and `minecraft:diamond` work. Separate multiple IDs with commas. **All materials** applies the selected action to every material.

| Activity | All materials | One material |
| --- | --- | --- |
| Picking up ground items | `titanbans:item-pickup` | `titanbans:item-pickup/gold_ingot` |
| Dropping items voluntarily | `titanbans:item-drop` | `titanbans:item-drop/diamond` |
| Eating or drinking | Choose an item | `titanbans:item-consume/golden_apple` |

To block dropping diamonds, choose **Drop** and enter `diamond`. Leave **Dropping items** off or the restriction will cover every material. [Chest withdrawals](./containers) are a separate action.

[Choose actions and duration](./action-restrictions#builder) · [Add the rule to the menu](./action-restrictions#apply)
