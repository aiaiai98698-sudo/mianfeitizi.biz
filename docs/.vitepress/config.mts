import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitepress'

const SITE_URL = 'https://mianfeitizi.biz'

function stripMd(text: string): string {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractFaqsFromMarkdown(mdPath: string): Array<{ question: string; answer: string }> {
  if (!fs.existsSync(mdPath)) return []
  const raw = fs.readFileSync(mdPath, 'utf8')
  const faqHeadingMatch = raw.match(/^##\s+.*(?:FAQ|疑问|问答).*$/im)
  if (!faqHeadingMatch || faqHeadingMatch.index === undefined) return []
  const faqSection = raw.slice(faqHeadingMatch.index + faqHeadingMatch[0].length)
  const items: Array<{ question: string; answer: string }> = []
  const qRegex = /^###\s+\d+\.\s+(.+)$/gm
  const matches = [...faqSection.matchAll(qRegex)]
  for (let i = 0; i < matches.length; i++) {
    const qMatch = matches[i]
    const start = (qMatch.index ?? 0) + qMatch[0].length
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? faqSection.length) : faqSection.length
    let body = faqSection.slice(start, end)
    const cutMarkers = ['\n<div class="ft-disclosure"', '\n---', '\n</div>', '\n<!-- /']
    for (const marker of cutMarkers) {
      const idx = body.indexOf(marker)
      if (idx !== -1) body = body.slice(0, idx)
    }
    const question = stripMd(qMatch[1])
    const answer = stripMd(body)
    if (question && answer.length >= 10) {
      items.push({ question, answer })
    }
  }
  return items
}

export default defineConfig({
  lang: 'zh-CN',
  title: '免费梯子 FREE TIZI',
  titleTemplate: ':title | 免费梯子 FREE TIZI',
  description:
    '免费梯子资源指南与网络服务消费决策平台。提供免费梯子评估、官方免费服务数据库、免费试用条件、额度限制、隐私风险评级及低价付费替代决策分析。',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items.filter((item) => !item.url.includes('404'))
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/jpeg', href: '/avatar.jpg' }],
    ['meta', { name: 'theme-color', content: '#263D37' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: '免费梯子 FREE TIZI' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '免费梯子 FREE TIZI',
        alternateName: 'FREE TIZI',
        url: SITE_URL,
        description: '免费梯子资源指南与网络服务消费决策平台——免费开始，理性选择。',
        inLanguage: 'zh-CN',
      }),
    ],
  ],

  transformPageData(pageData) {
    const relativePath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonicalUrl = `${SITE_URL}/${relativePath}`.replace(/\/+$/, '/')
    const resolvedCanonical = canonicalUrl === `${SITE_URL}/` ? SITE_URL + '/' : canonicalUrl
    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: resolvedCanonical }],
      ['meta', { property: 'og:title', content: pageData.title ? `${pageData.title} | 免费梯子 FREE TIZI` : '免费梯子 FREE TIZI' }],
      ['meta', { property: 'og:description', content: pageData.description || '免费梯子资源指南与网络服务消费决策平台——免费开始，理性选择。' }],
      ['meta', { property: 'og:url', content: resolvedCanonical }],
      ['meta', { property: 'og:image', content: `${SITE_URL}/avatar.jpg` }],
      ['meta', { name: 'twitter:card', content: 'summary' }],
      ['meta', { name: 'twitter:title', content: pageData.title ? `${pageData.title} | 免费梯子 FREE TIZI` : '免费梯子 FREE TIZI' }],
      ['meta', { name: 'twitter:description', content: pageData.description || '免费梯子资源指南与网络服务消费决策平台——免费开始，理性选择。' }],
      ['meta', { name: 'twitter:image', content: `${SITE_URL}/avatar.jpg` }]
    )

    const mdFile = path.join(process.cwd(), 'docs', pageData.relativePath)
    const faqs = extractFaqsFromMarkdown(mdFile)
    if (faqs.length >= 3) {
      pageData.frontmatter.head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        }),
      ])
    }

    const isUtilityPage = ['', '404', 'tools/', 'sitemap/', 'about/', 'methodology/', 'sources/', 'disclaimer/', 'changelog/'].includes(relativePath)
    if (relativePath && relativePath !== '404') {
      const sectionNames: Record<string, string> = {
        free: '免费梯子',
        services: '免费服务库',
        trials: '免费试用',
        vpn: '免费VPN',
        devices: '手机与电脑',
        clients: '客户端教程',
        safety: '安全与隐私',
        compare: '免费与付费',
        alternatives: '低价替代',
        brands: '品牌核实',
      }
      const parts = relativePath.split('/').filter(Boolean)
      const breadcrumbItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` },
      ]
      if (parts.length >= 1) {
        const secKey = parts[0]
        const secTitle = sectionNames[secKey] || secKey
        const secUrl = secKey === 'brands' ? `${SITE_URL}/alternatives/` : `${SITE_URL}/${secKey}/`
        if (parts.length === 1 && !relativePath.endsWith('/')) {
          breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: pageData.title || secTitle, item: resolvedCanonical })
        } else {
          breadcrumbItems.push({ '@type': 'ListItem', position: 2, name: secTitle, item: secUrl })
          if (parts.length >= 2 || (parts.length === 1 && secUrl !== resolvedCanonical)) {
            breadcrumbItems.push({
              '@type': 'ListItem',
              position: 3,
              name: pageData.title || parts[parts.length - 1],
              item: resolvedCanonical,
            })
          }
        }
      }
      pageData.frontmatter.head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        }),
      ])
    }

    if (!isUtilityPage) {
      pageData.frontmatter.head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: pageData.title || '免费梯子 FREE TIZI',
          description: pageData.description || '',
          inLanguage: 'zh-CN',
          datePublished: '2026-12-02',
          dateModified: '2026-12-02',
          author: {
            '@type': 'Organization',
            name: '免费梯子 FREE TIZI',
            url: SITE_URL,
          },
          publisher: {
            '@type': 'Organization',
            name: '免费梯子 FREE TIZI',
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/avatar.jpg`,
            },
          },
          mainEntityOfPage: resolvedCanonical,
        }),
      ])
    }
  },

  transformHtml(code) {
    return code
      .replace(/<div([^>]*class="vp-doc[^"]*"[^>]*)>/, '<div$1 data-pagefind-body>')
      .replace(/<div([^>]*class="[^"]*ft-disclosure[^"]*"[^>]*)>/g, '<div$1 data-pagefind-ignore>')
      .replace(/<div([^>]*class="[^"]*ft-tool-box[^"]*"[^>]*)>/g, '<div$1 data-pagefind-ignore>')
  },

  themeConfig: {
    logo: { src: '/avatar.jpg', alt: '免费梯子 FREE TIZI 标志' },
    siteTitle: '免费梯子 FREE TIZI',

    nav: [
      { text: '免费梯子', link: '/free/' },
      { text: '免费服务库', link: '/services/' },
      { text: '免费试用', link: '/trials/' },
      { text: '免费VPN', link: '/vpn/' },
      { text: '手机与电脑', link: '/devices/' },
      { text: '客户端教程', link: '/clients/' },
      { text: '安全与隐私', link: '/safety/' },
      { text: '免费与付费', link: '/compare/' },
      { text: '低价替代', link: '/alternatives/' },
    ],

    sidebar: {
      '/free/': [
        {
          text: '免费梯子专题',
          items: [
            { text: '免费梯子总览', link: '/free/' },
            { text: '免费梯子推荐与筛选', link: '/free/recommend' },
            { text: '免费梯子下载指南', link: '/free/download-guide' },
            { text: '长期使用可行性', link: '/free/long-term' },
            { text: '流量限制全解析', link: '/free/data-limits' },
            { text: '速度与晚高峰评估', link: '/free/speed' },
            { text: '连接失败常见排查', link: '/free/problems' },
            { text: '免费梯子替代方案', link: '/free/alternatives' },
          ],
        },
      ],
      '/services/': [
        {
          text: '免费服务数据库',
          items: [
            { text: '服务库总览', link: '/services/' },
            { text: '分类与核实状态说明', link: '/services/#status-legend' },
          ],
        },
      ],
      '/trials/': [
        {
          text: '免费试用专题',
          items: [
            { text: '免费试用总览', link: '/trials/' },
            { text: '新用户免费流量', link: '/trials/free-data' },
            { text: '试用到期与时间轴', link: '/trials/expiration' },
            { text: '取消自动续费指引', link: '/trials/cancellation' },
            { text: '开始条件与隐藏门槛', link: '/trials/conditions' },
          ],
        },
      ],
      '/vpn/': [
        {
          text: '免费VPN专题',
          items: [
            { text: '免费VPN总览', link: '/vpn/' },
            { text: '免费VPN推荐原则', link: '/vpn/recommend' },
            { text: 'Android 免费VPN', link: '/vpn/android' },
            { text: 'iPhone / iOS 免费VPN', link: '/vpn/ios' },
            { text: 'Windows 免费VPN', link: '/vpn/windows' },
            { text: 'macOS 免费VPN', link: '/vpn/mac' },
            { text: '免费VPN隐私政策审查', link: '/vpn/privacy' },
            { text: '免费VPN常见限制', link: '/vpn/limitations' },
            { text: '免费VPN与付费VPN对比', link: '/vpn/free-vs-paid' },
          ],
        },
      ],
      '/devices/': [
        {
          text: '手机与电脑指南',
          items: [{ text: '全平台选型总览', link: '/devices/' }],
        },
      ],
      '/clients/': [
        {
          text: '客户端数据库与教程',
          items: [{ text: '第三方代理客户端总览', link: '/clients/' }],
        },
      ],
      '/safety/': [
        {
          text: '安全与隐私研究',
          items: [{ text: '隐私风险与评级体系', link: '/safety/' }],
        },
      ],
      '/compare/': [
        {
          text: '免费与付费对比',
          items: [
            { text: '理性决策对比框架', link: '/compare/' },
            { text: '免费梯子 vs 付费梯子', link: '/compare/free-vs-paid' },
            { text: '免费VPN vs 付费VPN', link: '/compare/free-vpn-vs-paid-vpn' },
            { text: '免费试用 vs 正式订阅', link: '/compare/free-trial-vs-subscription' },
            { text: '免费额度 vs 付费单价', link: '/compare/free-quota-vs-paid-plan' },
            { text: '长期成本对比', link: '/compare/long-term-cost' },
          ],
        },
      ],
      '/alternatives/': [
        {
          text: '低价付费替代',
          items: [
            { text: '低价替代总览', link: '/alternatives/' },
            { text: '光速云替代专页', link: '/alternatives/guangsuyun' },
            { text: '低价付费替代指南', link: '/alternatives/low-cost' },
            { text: '光速云品牌档案', link: '/brands/guangsuyun/' },
          ],
        },
      ],
      '/brands/guangsuyun/': [
        {
          text: '光速云品牌专题（付费）',
          items: [
            { text: '光速云品牌与七档套餐', link: '/brands/guangsuyun/' },
            { text: '光速云是不是免费梯子？', link: '/brands/guangsuyun/is-it-free' },
            { text: '免费梯子与光速云区别', link: '/brands/guangsuyun/vs-free-tizi' },
            { text: '99元年付套餐分析', link: '/brands/guangsuyun/99-yearly-plan' },
            { text: '25元月付套餐分析', link: '/brands/guangsuyun/25-monthly-plan' },
            { text: '147元一次性套餐分析', link: '/brands/guangsuyun/147-onetime-plan' },
            { text: '免费不够用时如何选择？', link: '/brands/guangsuyun/how-to-choose' },
          ],
        },
      ],
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索免费服务与指南',
            buttonAriaLabel: '搜索免费服务与指南',
          },
          modal: {
            noResultsText: '未找到相关内容，可尝试搜索“免费试用”“流量限制”或“光速云”',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一节',
      next: '下一节',
    },

    lastUpdated: {
      text: '最近更新',
    },

    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '栏目导航',
    darkModeSwitchLabel: '主题切换',

    footer: {
      message:
        '免费开始，理性选择 · 本站部分商业替代页面含推广链接，通过链接注册可能为本站带来佣金 · Telegram: @XXFF555333',
      copyright:
        '© 2026 免费梯子 FREE TIZI (mianfeitizi.biz) · <a href="/tools/">工具中心</a> · <a href="/sitemap/">网站地图</a> · <a href="/about/">关于本站</a> · <a href="/sources/">资料来源</a> · <a href="/methodology/">测试方法</a> · <a href="/changelog/">更新日志</a> · <a href="/disclaimer/">免责声明</a>',
    },
  },
})
