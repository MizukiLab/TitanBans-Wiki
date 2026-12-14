<script setup>
import { withBase } from 'vitepress'
</script>

# Javadoc

在线参考列出了所有公开类、方法和返回值。点击下方链接在新标签页打开英文文档。

- <a :href="withBase('/api/reference/index.html')" target="_blank" rel="noopener">所有包</a>
- <a :href="withBase('/api/reference/search.html')" target="_blank" rel="noopener">查找类和方法</a>
- <a :href="withBase('/api/reference/net/mizukilab/titanbans/api/TitanBansAccess.html')" target="_blank" rel="noopener">获取 API</a>
- <a :href="withBase('/api/reference/net/mizukilab/titanbans/api/punishment/PunishmentService.html')" target="_blank" rel="noopener">创建和撤销案件</a>
- <a :href="withBase('/api/reference/net/mizukilab/titanbans/api/restriction/RestrictionService.html')" target="_blank" rel="noopener">检查限制</a>
- <a :href="withBase('/api/reference/net/mizukilab/titanbans/api/exception/ErrorCode.html')" target="_blank" rel="noopener">查询错误码</a>

第一次接入？从[编译依赖](./api)开始，再看[写入和事件示例](./events)。
