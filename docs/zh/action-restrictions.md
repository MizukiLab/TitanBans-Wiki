<script setup>
import ClickRule from '../.vitepress/theme/ClickRule.vue'
</script>

# 行为限制

想保护牧场里的动物，又让玩家继续喂食和剪羊毛？只勾选「禁止伤害动物」即可。要同时保护其他玩家，再勾选「禁止 PvP」。管理成员用这条规则处罚玩家后，限制才会生效。

每次处罚都有案件编号，可以查看原因、写内部备注，也可以[处理申诉](./appeals)。

## 想限制哪种行为？

- <span id="damage"></span>[禁止伤害玩家，保留打怪](./combat)
- <span id="animals"></span>[保护动物，或单独限制喂食、剪毛](./animals)
- <span id="clicks"></span>[区分物品左右键、拾取和丢弃](./items)
- <span id="redstone"></span>[保护线路，保留日常建造](./redstone)
- <span id="native"></span>[限制箱子取物或村民交易](./containers)
- <span id="more"></span>[限制鞘翅、珍珠或进入世界](./movement)
- <span id="writing"></span>[允许写草稿，禁止签署成书](./writing)
- <span id="available"></span>[暂停排位或付款](./plugin-permissions)
- <span id="trade"></span>[组合多项操作或升级为封禁](./combined)
- <span id="overlap"></span>[处理同时生效的多条限制](./combined#overlap)

[查看牧场规则实机截图](./animals)，或[按场景选配置示例](./recipes)。

## 行为限制生成器 {#builder}

- **禁止整类操作**时直接勾选。例如「禁止丢弃物品」适用于所有物品。
- **只限制特定操作**时点分类按钮。例如只禁丢弃钻石，选择「物品与箱子 → 丢弃」，填入 `diamond`，并取消「禁止丢弃物品」。
- **同时限制多项操作**时，再点一次分类按钮添加另一项。所有选中项分别生效，共用同一时长。要让两项在不同时间到期，请建两条规则。

生成器会检查原版物品、方块和食物 ID。不同游戏版本可用的材质会有差异，请选服务器支持的材质。多个条件展开后，每档合计最多 128 个行为和权限节点。

<ClickRule />

## 从生成规则到游戏内使用 {#apply}

以保护牧场为例，第一次禁止伤害动物 30 分钟，30 天内第三次起限制 1 天。玩家还能喂食、剪羊毛和攻击怪物。

1. **选择行为。** 只勾选「禁止伤害动物」。保留「禁止与动物交互」未选中，这样玩家仍能右键动物。
2. **设置时长。** 第一档保留 `30m`，点「添加累进档位」。第二档从第 `3` 次起，时长填 `1d`，统计周期填 `30d`。前两次都是 30 分钟，第三次及以后都是 1 天。想每次都限制 30 分钟，保留第一档即可。
3. **填写规则。** 展开「规则、菜单、范围与申诉」，将规则 ID 设为 `farm-protection`，菜单名填「保护牧场动物」，分类选「游戏玩法」，原因填「伤害牧场动物」。保留「允许申诉」即可让玩家[提交申诉](./appeals)。单服保留「单服或全网」。群组服可指定[子服或分组](./scopes)。
4. **分别复制两个片段。** 在[单服或代理的插件目录](./configuration)里，把「处罚规则」粘贴到 `config/punishments.yml` 已有的 `rules:` 下，与 `chat-spam:` 对齐。再切到「菜单文案」，复制到 `locales/network/zh_CN.yml` 的 `rules:` 下。需要英文菜单时，在 [`en_US.yml`](./ui) 中沿用相同 ID，翻译名称和原因。
5. **让管理成员使用。** 检查[角色允许的规则、范围和时长](./roles#limits)，在控制台执行 `tb reload`。游戏内输入 `/punish River farm-protection`，把 `River` 换成玩家名。核对预览后确认，处罚才会生效。

::: details 查看这个例子的两个配置片段
`config/punishments.yml` 的 `rules:` 下

```yaml
  "farm-protection":
    category: gameplay
    reason: "伤害牧场动物"
    scope: network
    appealable: true
    ladder-window: 30d
    ladder:
      1: restrict 30m (actions=[titanbans:animal-damage])
      3: restrict 1d (actions=[titanbans:animal-damage])
```

`locales/network/zh_CN.yml` 的 `rules:` 下

```yaml
  "farm-protection":
    name: "保护牧场动物"
    reason: "伤害牧场动物"
```
:::

**规则名称不会限制地点。** 上例保护生效范围内的所有动物，在牧场外也有效。规则 ID 请用小写字母、数字和短横线，新增时避免重名。以后改菜单名时保留原 ID，方便[延续违规计数](./rules#ladder)。

自定义时长可以填 `1h30m` 或 `permanent`（永久）。统计周期必须是有限时长。生成器的累进档位改变同一组限制的时长。如果还想在后续档位增加其他限制或改为封禁，可以参考[交易诈骗的阶梯配置](./combined#trade)。

想直接复制服规和菜单文字，可以[按场景选择示例](./recipes)。
