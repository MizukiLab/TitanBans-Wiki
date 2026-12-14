# 配置文件与重载

先确定哪台服务器负责管理规则。单服在 `plugins/TitanBansBukkit/` 编辑。群组服在代理的插件目录编辑，子服通过数据库接收已验证的配置。Linux 上请以实际生成的目录名为准。

## 修改哪个文件？

| 文件 | 用途 | 如何生效 |
|---|---|---|
| `server.yml` | 单服或子服的模式、数据库、聊天拦截 | 重启该服 |
| `node.yml` | 代理存储、消息、快捷命令 | 重启代理 |
| `config/network.yml` | 群组服分组、回退顺序和语言 | `titanbans reload` |
| `config/roles.yml` | 管理员角色、插件调用权限 | `titanbans reload` |
| `config/punishments.yml` | 规则、分类和阶梯 | `titanbans reload` |
| `config/ui/` · `locales/` | 通知、界面与翻译 | `titanbans reload` |

## 本机设置

以下为单服默认值摘录。`deny` 表示数据库无法完成登录检查时拒绝进入。`workers.storage` 控制存储工作线程数，`expiry-interval` 控制到期处理周期。

```yaml
login:
  database-failure-policy: deny
timing:
  expiry-interval: 30s
workers:
  storage: 2
```

## 安全地更新配置

先备份，再修改一类设置。YAML 用空格缩进，每个顶层键只出现一次。运行 `titanbans reload` 后用 `titanbans health` 检查状态，修改规则后再运行 `titanbans ladder show chat-spam` 检查实际阶梯。
