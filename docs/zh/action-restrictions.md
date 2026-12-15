<script setup>
import ClickRule from '../.vitepress/theme/ClickRule.vue'
</script>

# 行为限制

例如，只禁止用木斧左键砍树，右键给原木去皮和使用铁斧都照常。原版行为由 TitanBans 后端直接处理，插件提供的功能还可以通过权限单独限制。

行为限制和封禁一样，有独立的案件编号。管理成员可以查原因、写内部备注。如果规则允许申诉，玩家还可以[对这条限制提出申诉](./appeals)。

## 按物品限制左右键 {#clicks}

填入手持物品的原版 ID，例如 `wooden_axe`。勾选希望禁止的按键，再选择点击目标。「全部目标」会同时涵盖空气、方块和实体。可以同时勾选左右键。

<ClickRule />

1. 把生成的片段放到单服或代理的 `config/punishments.yml` 中，放在已有的 `rules:` 下，与 `chat-spam:` 对齐。添加多条规则时，每条使用不同的规则 ID。
2. 在[语言文件](./ui)里设置菜单名称，并[给相应角色授权](./roles#limits)。在控制台执行 `tb reload`。
3. 用 `/punish River tool-misuse` 预览。替换玩家名及你改过的规则 ID，核对后再确认。

| 想限制的操作 | 写入 `actions` 的内容 |
| --- | --- |
| 拿着木斧左键点方块 | `titanbans:left-click-block/wooden_axe` |
| 拿着木斧右键点任意目标 | `titanbans:right-click/wooden_axe` |
| 拿着雪球右键点空气 | `titanbans:right-click-air/snowball` |
| 拿着木棍右键点实体 | `titanbans:right-click-entity/stick` |

这里的物品指实际使用的那只手里的物品，按原版材质匹配。左键点实体针对直接攻击伤害。服务器只能处理收到的事件，客户端挥手动画可能仍会显示。第三方插件如果忽略事件取消，仍可能执行自己的操作。

## 还能单独限制什么？ {#native}

同一档可以列出多项操作，例如 `1: restrict 1h (actions=[titanbans:block-place/repeater, titanbans:block-place/piston])`。只限制中继器和活塞的放置，其他方块仍可放置。

| 操作 | 行为 ID |
| --- | --- |
| 禁止伤害其他玩家，或只限近战、弹射物 | `titanbans:pvp`、`titanbans:pvp-melee`、`titanbans:pvp-projectile` |
| 投掷末影珍珠及其传送、开始鞘翅滑翔 | `titanbans:ender-pearl`、`titanbans:elytra` |
| 修改告示牌、编辑或签署书、仅签署书 | `titanbans:sign-write`、`titanbans:book-write`、`titanbans:book-sign` |
| 和村民或流浪商人交易 | `titanbans:villager-trade` |
| 跨世界传送进入末地、下界、指定名称的世界 | `titanbans:enter-end`、`titanbans:enter-nether`、`titanbans:world/event` |
| 破坏、放置、右键操作指定方块 | `titanbans:block-break/diamond_ore`、`titanbans:block-place/piston`、`titanbans:block-interact/lever` |
| 吃下指定食物 | `titanbans:item-consume/golden_apple` |
| 拾取、丢弃、从实体箱子取出指定物品 | `titanbans:item-pickup/gold_ingot`、`titanbans:item-drop/diamond`、`titanbans:chest-withdraw/diamond` |

破坏、放置、拾取、丢弃和箱子取出可以省略斜杠和后面的 ID，限制所有材质。箱子取出限制仍允许存入。世界名 `event` 要换成实际名称，限制只检查跨世界传送和传送门，不会把已经在里面的玩家移走。群组服请先更新所有子服的后端 JAR。

## 通过其他插件的权限限制操作 {#available}

先查负责这项操作的插件，看它是否给下表左右两项分别设置了权限。如果两项操作共用一个权限，暂停后两项都会受影响。

| 暂停的操作 | 仍可使用的功能 |
| --- | --- |
| 加入排位赛 | 休闲对局和练习 |
| 上架拍卖品 | 购买和竞价 |
| 向其他玩家付款 | 收款 |
| 邀请新成员加入公会 | 保留会籍，继续参与公会聊天 |
| 发起传送请求 | 接受其他玩家的传送请求 |
| 设置新家 | 回到已有的家 |

可以先看[暂停付款一天的完整配置](./restrictions#permissions)，再把付款权限换成目标插件实际检查的权限。插件下次检查这项权限时，限制就会生效。

**没有单独的权限怎么办？** 有些商店会在成交前询问 TitanBans 是否允许交易。你可以向插件作者确认是否支持 [TitanBans 行为检查](./api)。如果要限制的是聊天，可以直接[按频道禁言](./restrictions#channels)。

## 同一条规则怎样逐步加重？ {#trade}

以自带的「交易诈骗」规则为例，插件统计最近 30 天内的违规次数。管理成员在[处罚菜单](./first-case)里选中规则后，可以先核对本次处罚。

| 违规次数 | 处罚内容 |
| --- | --- |
| 第一次 | 暂停交易和拍卖上架 3 天，玩家可以继续游戏。 |
| 第二次 | 两项限制延长至 30 天，同时暂停通过 EssentialsX 向其他玩家付款。 |
| 第三次及以后 | 封禁 7 天。 |

交易和拍卖上架需要相应插件接入行为检查。付款限制通过 LuckPerms 暂停 EssentialsX 的付款权限。[查看具体配置](./restrictions#trading)。

如果经济管理组只负责这一条规则，可以[限制角色可用的规则](./roles#limits)，再指定[负责的子服](./scopes)。分配权限时也要留意时长上限。上限为 1 天的成员无法执行第二档的 30 天限制。

## 两条限制同时生效，解除一条会怎样？ {#overlap}

假设同一天有两条案件，一条暂停付款 1 天，另一条暂停排位 7 天。第二天，玩家原本有的付款权限恢复，排位限制还剩 6 天。

如果两条案件都限制了**同一个权限**，只解除一条，另一条仍然有效。每条案件结束时，TitanBans 只移除这条案件加上的临时限制，玩家原有的权限设置仍然适用。

处罚合理，想提前结束时，可以[撤销处罚](./cases#corrections)。如果当时就罚错了，选择作废，插件会重新计算同一规则和生效范围内受影响的后续处罚。
