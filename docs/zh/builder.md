<script setup>
import Builder from '../.vitepress/theme/Builder.vue'
</script>

# 配置生成器

要设置PvP、动物保护、红石元件、物品左右键或权限限制？打开[行为限制生成器](./action-restrictions#builder)，可以同时生成处罚规则和菜单文案。

需要设置管理制度？可以直接生成[角色权限](./roles#builder)、[累进处罚](./rules#builder)或[通知样式](./ui#notifications)。下方生成器用于配置服务器连接。

选择平台和数据库，即可生成游戏服的 `server.yml`。群组服还会生成代理的 `node.yml`。每份文件旁都标有存放路径。

新装[单服](./quick-start)可以保留默认设置。已有配置请先[备份](./migration)，只合并需要修改的部分。也可以[直接下载示例配置](./examples)。

<Builder />

群组服还需在代理上填写实际子服名，参阅 [Velocity](./velocity) 或 [BungeeCord](./bungee) 教程。
