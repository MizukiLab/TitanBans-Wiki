# 物品与左右键

在[行为限制生成器](./action-restrictions#builder)中选择「物品左右键」，填入 `wooden_axe` 之类的原版物品 ID，多个物品用逗号分开。所选按键会应用到每一个目标。「全部目标」包括空气、方块和实体。左键只限方块、右键只限实体时，分两项添加。

| 想限制的操作 | 写入 `actions` 的内容 |
| --- | --- |
| 拿着木斧左键点方块 | `titanbans:left-click-block/wooden_axe` |
| 拿着木斧右键点任意目标 | `titanbans:right-click/wooden_axe` |
| 拿着雪球右键点空气 | `titanbans:right-click-air/snowball` |
| 拿着木棍右键点实体 | `titanbans:right-click-entity/stick` |

这里的物品指实际使用的那只手里的物品，按原版材质匹配。左键点实体针对直接攻击伤害。服务器只能处理收到的事件，客户端挥手动画可能仍会显示。第三方插件如果忽略事件取消，仍可能执行自己的操作。

## 拾取、丢弃和消耗品

在「方块操作」或「物品与箱子」中选好操作，再填原版 ID。可以用 `diamond` 或 `minecraft:diamond`，多项用逗号分隔。勾选「所有材质」时，限制会覆盖该操作的全部材质。

| 想禁止的操作 | 整类行为 ID | 只限指定材质的例子 |
| --- | --- | --- |
| 拾取地上物品 | `titanbans:item-pickup` | `titanbans:item-pickup/gold_ingot` |
| 主动丢弃物品 | `titanbans:item-drop` | `titanbans:item-drop/diamond` |
| 吃下食物或喝下饮品 | 需指定物品 | `titanbans:item-consume/golden_apple` |

只禁丢弃钻石时，在「丢弃」里填 `diamond`，保留整类「禁止丢弃物品」未勾选。勾选整类会限制所有物品。[从箱子取出](./containers)是另一项操作。

[选择操作和时长](./action-restrictions#builder) · [把规则加入处罚菜单](./action-restrictions#apply)
