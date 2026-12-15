<script setup>
import ModerationBuilder from '../.vitepress/theme/ModerationBuilder.vue'
</script>

# 固定处罚与累进处罚

管理人员在 `/punish` 里选中一条服规后，TitanBans 会按服主设好的标准给出处罚。[角色](./roles)决定谁可以使用这条规则。默认服规可以直接用。

**固定处罚**指每次违反同一条服规都执行相同的处罚。**累进处罚**指在规定时间内重复违规时，处罚会按次数逐步加重。

## 默认有哪些服规？ {#defaults}

输入 `/punish River` 可以从菜单选规则，也可以用下表的命令直接预览。把 `River` 换成玩家名，预览时不要在末尾加理由。

| 服规 | 直接预览 | 默认处罚 |
| --- | --- | --- |
| 聊天刷屏 | `/punish River chat-spam` | 从禁言 30 分钟逐步加重到 3 天 |
| 辱骂与骚扰 | `/punish River abuse` | 从警告逐步加重到永久封禁 |
| 作弊 | `/punish River cheating` | 第一次封禁 30 天，第二次 90 天，第三次起永久封禁 |
| 交易诈骗 | `/punish River scam-trading` | 第一次[限制交易](./restrictions) 3 天，第二次限制交易和付款 30 天，第三次起封禁 7 天 |

协管可以使用前两条规则，最长 1 天。版主可以使用全部四条，最长 30 天。超出 30 天或需要永久封禁时，交给管理员处理。

## 插件怎么决定罚多久？ {#ladder}

插件只统计同一玩家、同一规则、同一[处罚范围](./scopes)内的违规。默认统计最近 30 天，作弊规则单独统计最近 180 天。聊天刷屏的记录不会加重作弊处罚。

| 算上这次 | 第 1–2 次 | 第 3–4 次 | 第 5–6 次 | 第 7 次起 |
| --- | --- | --- | --- | --- |
| 聊天刷屏 | 禁言 30 分钟 | 禁言 6 小时 | 禁言 1 天 | 禁言 3 天 |
| 辱骂与骚扰 | 警告 | 封禁 1 天 | 封禁 7 天 | 永久封禁 |

例如 River 在最近 30 天已有两次刷屏记录，这次算第三次。输入 `/tb ladder status River chat-spam` 能看到下次将禁言 6 小时，查询本身不会执行处罚。

## 给新规则选择处罚方式

例如，服务器禁止发布广告时，可以从下面两种方案中选一种。

- [固定封禁](./fixed-ban)每次封禁 1 天。示例中的巡查员只能使用这条规则，无法自行指定时长。
- [累进处罚](./custom-rule)从警告开始，30 天内再次发布广告则禁言 1 小时。

## 把首次刷屏改成警告 {#edit}

打开单服或代理的 `config/punishments.yml`。在原有 `rules:` 下只替换 `chat-spam` 这一段，保留其他规则和 `conduct` 分类。以下是自定义示例。

```yaml
  chat-spam:
    category: conduct
    reason: "重复发送消息"
    ladder-window: 30d
    ladder:
      1: warn
      2: mute 30m
      3: mute 6h
      5: mute 1d
```

`ladder` 里的数字表示从第几次开始执行这一档。这里第四次仍禁言 6 小时，因为下一档从第五次开始。保存后在控制台重载。`show` 查看规则，`status` 查看指定玩家下次会触发哪一档。

```text
titanbans reload
titanbans ladder show chat-spam
titanbans ladder status River chat-spam
```

[查看另外两套刷屏处罚示例](./examples#spam)。

## 累进处罚生成器 {#builder}

以发布广告为例，第一次警告，第二次禁公共聊天，第三次连私聊一起禁，第四次起封禁。次数可以跳号，插件沿用已达到的最高一档。想固定处罚就只留第一档。限制物品、排位或交易时请用[行为限制生成器](./action-restrictions#builder)。

<ModerationBuilder mode="ladder" />

`channels=["public", "private"]` 只改变该档的禁言频道。请在各服[映射私聊命令](./restrictions#channels)。保存规则并[设置菜单名及授权](./custom-rule)，执行 `tb reload`，再用 `/tb ladder show advertising` 查看。改了 ID 时替换命令里的 ID。

### 每一档都能用不同理由吗？ {#step-options}

可以。留空时沿用规则原因。若第二档设置了独立原因，可在 `locales/network/zh_CN.yml` 已有的 `rules:` 下为该档提供翻译。`step-reasons` 的数字与该档开始次数一致。


```yaml
  advertising:
    name: "发布广告"
    reason: "宣传其他服务器"
    step-reasons:
      2: "重复发布广告"
```

下列两行是手写 `ladder:` 档位的示例。第二档附带可用于[通知模板](./placeholders)的 `meta:headline`，第四档让在线玩家收到局部封禁时断开连接。保留包含冒号和空格的整行值外侧的单引号。私密信息请写入内部备注。

```yaml
      2: 'mute 1h (channels=[public], reason="Repeated advertising", meta={headline: "Chat paused"})'
      4: ban 7d (eviction=disconnect)
```
