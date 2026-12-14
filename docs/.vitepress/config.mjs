import { defineConfig } from 'vitepress'
import { menu, guideLinks } from './navigation.mjs'

const base = process.env.DOCS_BASE || '/'
export default defineConfig({
  base,
  transformPageData: guideLinks,
  title: 'TitanBans Wiki',
  lang: 'en-US',
  description: 'Set up staff roles, fixed bans and escalating penalties in TitanBans. Learn to moderate a Minecraft server and review appeals.',
  head: [['link', { rel: 'icon', href: base + 'favicon.svg' }]],
  locales: {
    root: { label: 'English', lang: 'en-US', themeConfig: menu(true) },
    zh: {
      description: 'TitanBans 服务器处罚、申诉与权限管理指南',
      label: '简体中文', lang: 'zh-CN',
      themeConfig: {
        ...menu(false),
        outline: { label: '本页目录' },
        sidebarMenuLabel: '文档目录', returnToTopLabel: '返回顶部',
        darkModeSwitchLabel: '外观', lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式', langMenuLabel: '切换语言',
        docFooter: { prev: '上一篇', next: '下一篇' },
        notFound: { title: '找不到此页', quote: '请检查地址，或使用搜索查找命令和配置。', linkText: '返回首页' }
      }

    }
  },
  themeConfig: {
    logo: '/mark.svg', i18nRouting: true,
    search: {
      provider: 'local',
      options: {
        miniSearch: { options: {
          tokenize: function (text) {
            return text.toLowerCase().match(/[a-z0-9_]+|[\u3400-\u9fff]/g) || []
          }
        }, searchOptions: { prefix: true, fuzzy: false, combineWith: 'AND' } },
        locales: {
          zh: { translations: {
            button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
            modal: { displayDetails: '显示详情', resetButtonTitle: '清除', backButtonTitle: '返回',
              noResultsText: '没有匹配的内容', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
          } }
        }
      }
    }
  }
})
