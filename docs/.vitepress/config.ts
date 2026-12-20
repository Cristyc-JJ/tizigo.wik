import { defineConfig } from 'vitepress'

const SITE_URL = 'https://tizigo.wiki'
const SITE_NAME = '梯子GO'

export default defineConfig({
  lang: 'zh-CN',
  title: '梯子GO',
  titleTemplate: ':title｜梯子GO',
  description: '梯子GO（tizigo.wiki）是面向中文用户的梯子推荐知识百科：涵盖梯子推荐排行榜、品牌资料核验、2026 年度总结、2027 选购指南、客户端教程、AI 网络工具与故障排查。',
  cleanUrls: false,
  lastUpdated: true,
  sitemap: {
    hostname: SITE_URL,
    lastmodDateOnly: true
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '梯子GO RSS', href: '/rss.xml' }],
    ['link', { rel: 'alternate', type: 'text/plain', title: 'llms.txt', href: '/llms.txt' }],
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }],
    ['meta', { name: 'author', content: '梯子GO 编辑部' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-default.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/og-default.svg` }],
    ['meta', { name: 'theme-color', content: '#F8F7F4' }]
  ],
  transformHead({ pageData }) {
    const rel = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '.html')
    const urlPath = rel ? `/${rel}` : '/'
    const canonical = `${SITE_URL}${urlPath}`
    const title = pageData.frontmatter.title || pageData.title || '梯子GO'
    const desc = pageData.frontmatter.description || pageData.description || '让每一次梯子选择，都有清晰的依据。'
    const isHome = pageData.relativePath === 'index.md'

    const tags: Array<[string, Record<string, string>, string?]> = [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }],
      ['meta', { property: 'og:title', content: `${title}｜${SITE_NAME}` }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { name: 'twitter:title', content: `${title}｜${SITE_NAME}` }],
      ['meta', { name: 'twitter:description', content: desc }]
    ]

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#org`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.svg`
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: '梯子推荐知识百科、品牌资料核验与网络技术教程',
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#org` }
      }
    ]

    if (isHome) {
      graph.push({
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: `${title}｜${SITE_NAME}`,
        description: desc,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        dateModified: '2026-12-20'
      })
      graph.push({
        '@type': 'ItemList',
        name: '梯子GO 核心栏目',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '梯子推荐排行榜', url: `${SITE_URL}/ranking/` },
          { '@type': 'ListItem', position: 2, name: '好用梯子推荐', url: `${SITE_URL}/guide/best/` },
          { '@type': 'ListItem', position: 3, name: '2026 年度梯子总结', url: `${SITE_URL}/annual/2026/` },
          { '@type': 'ListItem', position: 4, name: '2027 梯子选购指南', url: `${SITE_URL}/annual/2027/` },
          { '@type': 'ListItem', position: 5, name: '客户端中心', url: `${SITE_URL}/clients/` },
          { '@type': 'ListItem', position: 6, name: 'AI 工具中心', url: `${SITE_URL}/ai/` }
        ]
      })
    } else {
      const parts = urlPath.split('/').filter(Boolean)
      const crumbs = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
      ]
      let acc = ''
      parts.forEach((seg, idx) => {
        acc += `/${seg}`
        crumbs.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === parts.length - 1 ? title : seg,
          item: `${SITE_URL}${acc}${idx === parts.length - 1 && seg.endsWith('.html') ? '' : '/'}`
        })
      })
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: crumbs
      })
      graph.push({
        '@type': pageData.frontmatter.schemaType || 'Article',
        headline: title,
        description: desc,
        mainEntityOfPage: canonical,
        inLanguage: 'zh-CN',
        dateModified: pageData.frontmatter.updated || '2026-12-20',
        author: { '@type': 'Organization', name: '梯子GO 编辑部', url: `${SITE_URL}/about/` },
        publisher: { '@id': `${SITE_URL}/#org` }
      })
    }

    if (Array.isArray(pageData.frontmatter.faq) && pageData.frontmatter.faq.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: pageData.frontmatter.faq.map((q: { q: string; a: string }) => ({
          '@type': 'Question',
          name: q.q,
          acceptedAnswer: { '@type': 'Answer', text: q.a }
        }))
      })
    }

    tags.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    ])
    return tags
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '梯子GO',
    nav: [
      {
        text: '梯子推荐',
        items: [
          { text: '好用梯子推荐', link: '/guide/best/' },
          { text: '稳定梯子推荐', link: '/guide/stability/' },
          { text: '高速梯子推荐', link: '/guide/speed/' },
          { text: '便宜梯子推荐', link: '/guide/budget/' },
          { text: '性价比梯子', link: '/guide/value/' },
          { text: '新手选购指南', link: '/guide/beginners/' },
          { text: '月付 / 年付对比', link: '/guide/monthly/' },
          { text: 'AI 场景选购', link: '/guide/ai/' },
          { text: '流媒体与多设备', link: '/guide/streaming/' },
          { text: '节点与地区', link: '/guide/nodes/' }
        ]
      },
      { text: '梯子排行', link: '/ranking/' },
      { text: '品牌评测', link: '/reviews/' },
      {
        text: '年度专题',
        items: [
          { text: '2026 年度总结', link: '/annual/2026/' },
          { text: '2027 选购前瞻', link: '/annual/2027/' }
        ]
      },
      { text: '客户端', link: '/clients/' },
      { text: 'AI 工具', link: '/ai/' },
      { text: '使用教程', link: '/tutorials/' },
      { text: '梯子百科', link: '/network/' },
      { text: '工具', link: '/tools/' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '按需求选购梯子',
          items: [
            { text: '好用梯子推荐', link: '/guide/best/' },
            { text: '稳定梯子推荐', link: '/guide/stability/' },
            { text: '高速梯子推荐', link: '/guide/speed/' },
            { text: '便宜梯子推荐', link: '/guide/budget/' },
            { text: '性价比梯子推荐', link: '/guide/value/' },
            { text: '新手梯子购买指南', link: '/guide/beginners/' },
            { text: '月付梯子推荐', link: '/guide/monthly/' },
            { text: '年付梯子推荐', link: '/guide/annual/' },
            { text: 'AI 使用梯子指南', link: '/guide/ai/' },
            { text: '流媒体梯子指南', link: '/guide/streaming/' },
            { text: '多设备梯子选购', link: '/guide/multi-device/' },
            { text: '梯子节点怎么选', link: '/guide/nodes/' }
          ]
        },
        {
          text: '相关深度分析',
          items: [
            { text: '梯子套餐价格分析', link: '/guide/pricing-analysis' },
            { text: '梯子流量倍率解释', link: '/guide/traffic-multiplier' },
            { text: '晚高峰网络质量', link: '/guide/peak-hours' },
            { text: '梯子节点数量与体验', link: '/guide/node-count' },
            { text: '适合长期使用的梯子', link: '/guide/long-term-selection' },
            { text: '购买前 8 项核验检查表', link: '/guide/buying-verification-checklist' }
          ]
        }
      ],
      '/ranking/': [
        {
          text: '排行榜与品牌档案',
          items: [
            { text: '梯子推荐排行榜', link: '/ranking/' },
            { text: '品牌资料库索引', link: '/reviews/' },
            { text: '测评方法与口径', link: '/about/methodology' }
          ]
        }
      ],
      '/reviews/': [
        {
          text: '12 家品牌评测资料库',
          items: [
            { text: '全部品牌对比总览', link: '/reviews/' },
            { text: '★ 边缘节点（主推）', link: '/reviews/bianyuanjiedian' },
            { text: '极连云', link: '/reviews/jilianyun' },
            { text: '光年梯', link: '/reviews/guangnianti' },
            { text: '速界', link: '/reviews/sujie' },
            { text: '快狸', link: '/reviews/kuaili' },
            { text: '可信云', link: '/reviews/kexinyun' },
            { text: '云界线', link: '/reviews/yunjiexian' },
            { text: '大佬云', link: '/reviews/dalaoyun' },
            { text: '环球梯', link: '/reviews/huanqiuti' },
            { text: '闪电鼠', link: '/reviews/shandianshu' },
            { text: '榴莲云', link: '/reviews/liulianyun' },
            { text: '神行加速', link: '/reviews/shenxingjiasu' }
          ]
        }
      ],
      '/annual/': [
        {
          text: '年度专题',
          items: [
            { text: '2026 年度梯子总结（含排行）', link: '/annual/2026/' },
            { text: '2026 套餐价格观察', link: '/annual/2026-pricing-observation' },
            { text: '2026 客户端使用总结', link: '/annual/2026-clients-summary' },
            { text: '2027 选购指南与前瞻（含排行）', link: '/annual/2027/' },
            { text: '2027 套餐选择建议', link: '/annual/2027-plan-selection' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '客户端与代理内核',
          items: [
            { text: '客户端中心总览', link: '/clients/' },
            { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev' },
            { text: 'Shadowrocket（小火箭）', link: '/clients/shadowrocket' },
            { text: 'Stash', link: '/clients/stash' },
            { text: 'v2rayN', link: '/clients/v2rayn' },
            { text: 'v2rayNG', link: '/clients/v2rayng' },
            { text: 'Hiddify', link: '/clients/hiddify' },
            { text: 'FlClash', link: '/clients/flclash' },
            { text: 'NekoBox', link: '/clients/nekobox' },
            { text: 'Mihomo 内核', link: '/clients/mihomo' },
            { text: 'sing-box 内核', link: '/clients/sing-box' },
            { text: '跨平台对比', link: '/clients/cross-platform' },
            { text: 'Mihomo 与 sing-box 区别', link: '/clients/cores' }
          ]
        }
      ],
      '/ai/': [
        {
          text: 'AI 网络工具中心',
          items: [
            { text: 'AI 工具总览', link: '/ai/' },
            { text: 'ChatGPT 网络问题', link: '/ai/chatgpt' },
            { text: 'Gemini 网络问题', link: '/ai/gemini' },
            { text: 'Claude 网络问题', link: '/ai/claude' },
            { text: 'DeepSeek 与国内直连', link: '/ai/deepseek' },
            { text: 'Perplexity 使用指南', link: '/ai/perplexity' },
            { text: 'Grok 访问指南', link: '/ai/grok' },
            { text: 'Google AI Studio', link: '/ai/google-ai-studio' },
            { text: 'Microsoft Copilot', link: '/ai/microsoft-copilot' },
            { text: '连接成功但无法使用', link: '/ai/ai-connected-not-working' },
            { text: '多种 AI 客户端分流', link: '/ai/multi-ai-routing' }
          ]
        }
      ],
      '/network/': [
        {
          text: '基础概念与核心名词',
          items: [
            { text: '梯子技术百科总览（37 篇）', link: '/network/' },
            { text: '代理、VPN 与梯子的区别', link: '/network/proxy-vs-vpn' },
            { text: '节点、订阅与协议基础', link: '/network/nodes-and-protocols' },
            { text: 'IEPL 与 IPLC 专线区别', link: '/network/iepl-vs-iplc' },
            { text: 'BGP 与中转线路区别', link: '/network/bgp-vs-transit' },
            { text: '判断线路宣传是否可信', link: '/network/line-claims-check' },
            { text: '延迟、丢包、抖动与带宽', link: '/network/quality-metrics' },
            { text: 'DNS 与 IP 地址解析', link: '/network/dns-and-ip' }
          ]
        },
        {
          text: '代理协议与加密原理',
          collapsed: false,
          items: [
            { text: 'Shadowsocks 协议原理', link: '/network/shadowsocks-protocol' },
            { text: 'VMess、VLESS 与 Trojan', link: '/network/vmess-vless-trojan' },
            { text: 'Hysteria2、TUIC 与 QUIC', link: '/network/hysteria2-tuic-quic' },
            { text: 'TLS、SNI 与 REALITY', link: '/network/tls-reality-encryption' },
            { text: '代理协议选择指南', link: '/network/protocol-selection-guide' }
          ]
        },
        {
          text: '线路架构与运营商网络',
          collapsed: false,
          items: [
            { text: '163、CN2 GT 与 CN2 GIA', link: '/network/cn2-gia-gt-163' },
            { text: 'AS9929 与 CMIN2 回程', link: '/network/cmin2-as9929-routing' },
            { text: 'Anycast 与 CDN 中转', link: '/network/anycast-and-cdn-relay' },
            { text: '三网互联与跨网绕路', link: '/network/isp-peering-interconnect' },
            { text: '住宅 IP 与机房 IP 区别', link: '/network/home-broadband-vs-datacenter' }
          ]
        },
        {
          text: '分流规则、路由与 DNS',
          collapsed: false,
          items: [
            { text: '规则分流匹配顺序', link: '/network/rule-based-routing' },
            { text: 'GeoSite 与 GeoIP 规则集', link: '/network/geosite-geoip-ruleset' },
            { text: 'Fake-IP 与 Redir-Host', link: '/network/fake-ip-vs-redir-host' },
            { text: 'DoH、DoT 与 UDP DNS', link: '/network/doh-dot-dns-encryption' },
            { text: 'DNS 泄漏与 WebRTC', link: '/network/dns-leak-and-webrtc' }
          ]
        },
        {
          text: '客户端内核与高级功能',
          collapsed: false,
          items: [
            { text: 'HTTP 与 SOCKS5 代理', link: '/network/http-socks5-proxy' },
            { text: 'TUN 虚拟网卡底层原理', link: '/network/tun-virtual-nic' },
            { text: '策略组类型详解', link: '/network/url-test-fallback-loadbalance' },
            { text: '订阅转换安全风险', link: '/network/subscription-conversion-safety' },
            { text: '覆写 Override 入门', link: '/network/override-mixin-config' }
          ]
        },
        {
          text: 'IP 信誉、解锁与风控',
          collapsed: false,
          items: [
            { text: 'IP 纯净度与风控评分', link: '/network/ip-reputation-and-risk' },
            { text: '流媒体地区识别原理', link: '/network/streaming-unlock-principle' },
            { text: 'AI 平台地区检测机制', link: '/network/ai-region-detection' },
            { text: 'IPv4 与 IPv6 双栈影响', link: '/network/ipv4-vs-ipv6-proxy' },
            { text: 'Cloudflare 盾与验证缓解', link: '/network/cdn-cloudflare-challenge' }
          ]
        },
        {
          text: '隐私安全、诊断与工具',
          collapsed: false,
          items: [
            { text: '无日志声明理性看待', link: '/network/zero-log-and-privacy' },
            { text: 'MTU 分片与 TCP MSS', link: '/network/mtu-fragmentation-speed' },
            { text: 'Ping、Traceroute 与 MTR', link: '/network/mtr-traceroute-diagnosis' },
            { text: '软路由与旁路由科普', link: '/network/router-openwrt-proxy' },
            { text: '局域网共享与端口安全', link: '/network/lan-sharing-and-security' }
          ]
        }
      ],
      '/tutorials/': [
        {
          text: '使用教程',
          items: [
            { text: '教程总览与学习路线', link: '/tutorials/' },
            { text: '梯子订阅导入教程', link: '/tutorials/subscription-import' },
            { text: '系统代理与 TUN 模式区别', link: '/tutorials/system-proxy-vs-tun' },
            { text: '不同设备梯子使用方法', link: '/tutorials/multi-device-setup' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障排查',
          items: [
            { text: '排查总览与症状对照', link: '/troubleshooting/' },
            { text: '订阅无法更新怎么办', link: '/troubleshooting/subscription-update-failed' },
            { text: '节点连接超时排查', link: '/troubleshooting/node-timeout' },
            { text: '连接成功却打不开网页', link: '/troubleshooting/connected-no-internet' },
            { text: '梯子连接失败排查', link: '/troubleshooting/connection-failed' },
            { text: '梯子 DNS 问题排查', link: '/troubleshooting/dns-issues' },
            { text: '手机和电脑体验不同原因', link: '/troubleshooting/mobile-vs-desktop' }
          ]
        }
      ],
      '/about/': [
        {
          text: '关于梯子GO',
          items: [
            { text: '关于本站', link: '/about/' },
            { text: '测评方法与口径', link: '/about/methodology' },
            { text: '推广披露与免责声明', link: '/about/disclosure' }
          ]
        }
      ]
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '最近修订',
      formatOptions: { dateStyle: 'short' }
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '栏目导航',
    darkModeSwitchLabel: '主题切换',
    footer: {
      message: '让每一次梯子选择，都有清晰的依据。本站采用 Champagne Editorial 编辑标准，资料缺项均明确标记「待核实」。',
      copyright: '© 2026 梯子GO（tizigo.wiki） · <a href="/about/">关于本站</a> · <a href="/about/methodology.html">测评方法</a> · <a href="/about/disclosure.html">推广披露</a> · <a href="/sitemap.xml">Sitemap</a> · <a href="/rss.xml">RSS</a>'
    }
  }
})
