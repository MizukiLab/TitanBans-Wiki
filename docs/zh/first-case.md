# 第一次处罚

使用测试服和两个测试账号。下文用 `Alex` 代表管理员，`River` 代表已登录过的普通玩家。控制台命令去掉开头的 `/`。

## 一次可验证的禁言

1. 给 Alex 分配 [moderator 角色](./roles)。用 River 发送一条普通消息，确认 Alex 能收到。
2. 用 Alex 执行下面第一行，记下返回的案件编号。第二行检查当前生效的处罚。

```text
/titanbans mute River 5m network Chat test
/titanbans check River
```

3. 再次发言。River 应看到禁言提示，Alex 应收不到消息。群组服还可切到另一台子服再测。
4. 将下方编号换成实际编号。撤销后再次发言，确认对方收到了消息。

```text
/titanbans case 7AB2CDE revoke Test complete
/titanbans history River
```

## 试用规则菜单

运行 `/punish River`，选择聊天分类和 `chat-spam`，核对目标、作用域、时长与原因。只想预览时请取消。直接输入 `/punish River chat-spam` 可进入确认页。

![River 的确认处罚界面，绿色方块用于执行处罚](/images/zh/confirm.webp)

将鼠标移到书上核对原因。点击绿色方块会执行处罚，演练时选择底部「取消」可避免新增案件。

::: warning
在规则后附上原因可能直接执行处罚。撤销仍保留累进记录。误罚请查看[案件纠错](./cases)。
:::
