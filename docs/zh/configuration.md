# 配置文件与重载

先确定哪台服务器负责管理规则。单服在 `plugins/TitanBansBukkit/` 编辑。群组服在代理的插件目录编辑，子服通过数据库接收已验证的配置。Linux 上请以实际生成的目录名为准。

可以[下载示例配置](./examples)，也可以[自己选择数据库和通信方式](./builder)。

## 修改哪个文件？

| 文件 | 用途 | 如何生效 |
|---|---|---|
| `server.yml` | 单服或子服的模式、数据库、聊天拦截 | 重启该服 |
| `node.yml` | 代理存储、消息、快捷命令 | 重启代理 |
| `config/network.yml` | 群组服分组、回退顺序和语言 | `titanbans reload` |
| `config/roles.yml` | 管理员角色、插件调用权限 | `titanbans reload` |
| `config/punishments.yml` | 规则、分类和阶梯 | `titanbans reload` |
| `config/ui/` · `locales/` | 通知、界面与翻译 | `titanbans reload` |

## 安全地更新配置

先备份，再修改一类设置。YAML 用空格缩进，每个顶层键只出现一次。运行 `titanbans reload` 可更新规则、角色和消息。更改 `node.yml` 或 `server.yml` 后需重启。
