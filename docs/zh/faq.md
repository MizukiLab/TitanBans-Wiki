# 常见问题与排查

先在单服或代理控制台运行 `titanbans setup`，再运行 `titanbans health`。记下第一个错误和配置路径，按下面的现象定位。

## 单服为何尝试连接 MongoDB？

检查 `plugins/TitanBansBukkit/server.yml`。旧文件缺少 `mode` 时会走群组服路径。检查是否误用了 `examples/network.yml`。确认数据位置后按[单服安装](./standalone)修改并重启。

## 数据库连接失败怎么办？

- MongoDB 要使用副本集。核对 URI 的 `replicaSet` 名称和每个进程的环境变量。
- MySQL 或 PostgreSQL 先建库，检查地址、用户名、建表和建索引权限。
- SQLite 检查父目录的写权限。群组服确认不同节点实际指向同一文件。

## 有权限节点，为什么仍提示拒绝？

在处理命令的节点查询 LuckPerms。检查是否授予了两个无继承关系的角色，目标等级、时长、作用域和规则是否都在允许范围内。`helper` 可以使用部分规则，但不能直接执行 `/titanbans ban`。参阅[角色配置](./roles)。

## 命令能运行，为什么没有弹窗？

`/punish River` 先打开物品栏。试用 `/titanbans lookup` 检查原生弹窗，核对[客户端协议](./compatibility)以及代理和当前子服的[消息配置](./messaging)。切服后请重新打开界面。

## 禁言后为什么还能私聊或交易？

先用 `/titanbans check River` 查当前生效范围。默认禁言覆盖公开聊天。私聊依赖频道映射，交易需要自定义行为检查或相应权限节点。参见[限制说明](./scopes)。

## Folia 或 BungeeCord 出现警告怎么办？

Folia 需要声明支持该平台的 LuckPerms。BungeeCord #2118 在停服后偶发 `ErrorManager: 1`，仅装 LuckPerms 时也观察到过同类日志，具体原因未确认。先核对停服前的首个异常，区分日志关闭错误和数据写入错误。

## 为什么跨服后处罚没有同步？

1. 在代理执行 `/titanbans check River lobby` 和 `/titanbans check River survival-1`，把示例名称替换成实际子服。结果不一致时先核对[处罚作用域](./scopes)和分组成员。
2. 两边都显示处罚时，检查代理与子服的 `network-id`、数据库和时钟。使用 SQLite 时，核对是否共用同一个本地文件。
3. 只在某一服能使用付款命令时，检查该服的 LuckPerms 是否加载，并核对交易插件实际检查的权限节点。若只是菜单点击没有响应，请查看[消息通信](./messaging)。

## 如何反馈问题？

提供插件和平台版本、Java 版本、部署模式、数据库类型、通信方式、复现步骤、预期结果和首个异常堆栈。请遮盖凭据、连接地址、玩家隐私、内部备注和真实案件内容。
