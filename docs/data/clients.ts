export interface ClientItem {
  slug: string
  name: string
  kind: '客户端' | '代理内核'
  logo: string
  logoSource: string
  platforms: string[]
  license: string
  core: string
  summary: string
  officialUrl: string
  repoUrl: string
  releaseUrl: string
  detailUrl: string
  storeNote: string
  lastChecked: string
  badge: string
  color: string
}

export const clients: ClientItem[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    kind: '客户端',
    logo: '/assets/clients/clash-verge-rev.png',
    logoSource: 'https://raw.githubusercontent.com/clash-verge-rev/clash-verge-rev/dev/src-tauri/icons/128x128.png',
    platforms: ['Windows', 'macOS', 'Linux'],
    license: '开源免费（GPL-3.0）',
    core: 'Mihomo（原 Clash.Meta）',
    summary: '桌面端最常用的图形界面客户端之一，支持订阅管理、规则分流、系统代理与 TUN 模式。',
    officialUrl: 'https://www.clashverge.dev/',
    repoUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    releaseUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    detailUrl: '/clients/clash-verge-rev.html',
    storeNote: '从 GitHub Releases 下载官方安装包，避免第三方捆绑站。',
    lastChecked: '2026-12-20',
    badge: 'CV',
    color: '#333333'
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket',
    kind: '客户端',
    logo: '/assets/clients/shadowrocket.jpg',
    logoSource: 'Apple App Store 公开应用图标（id932747118）',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    license: '付费买断（App Store）',
    core: '内置规则代理引擎',
    summary: 'iOS 端广泛使用的轻量规则代理工具，中文圈俗称「小火箭」，兼容性广、上手门槛低。',
    officialUrl: 'https://apps.apple.com/app/shadowrocket/id932747118',
    repoUrl: '',
    releaseUrl: 'https://apps.apple.com/app/shadowrocket/id932747118',
    detailUrl: '/clients/shadowrocket.html',
    storeNote: '仅通过非国区 Apple App Store 官方页面获取，谨防同名山寨应用。',
    lastChecked: '2026-12-20',
    badge: 'SR',
    color: '#5C5852'
  },
  {
    slug: 'stash',
    name: 'Stash',
    kind: '客户端',
    logo: '/assets/clients/stash.jpg',
    logoSource: 'Apple App Store 公开应用图标（id1596063349）',
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS'],
    license: '付费买断（App Store）',
    core: 'Clash 规则兼容引擎',
    summary: 'Apple 生态下面向 Clash 规则生态打造的客户端，适合希望在 iPhone/Mac 间保持配置一致的用户。',
    officialUrl: 'https://stash.wiki/',
    repoUrl: '',
    releaseUrl: 'https://apps.apple.com/app/stash-rule-based-proxy/id1596063349',
    detailUrl: '/clients/stash.html',
    storeNote: '官方文档与规则示例位于 stash.wiki，购买请走官方 App Store。',
    lastChecked: '2026-12-20',
    badge: 'ST',
    color: '#7A6C58'
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    kind: '客户端',
    logo: '/assets/clients/v2rayn.ico',
    logoSource: 'https://raw.githubusercontent.com/2dust/v2rayN/master/v2rayN/v2rayN.Desktop/Assets/v2rayN.ico',
    platforms: ['Windows', 'Linux', 'macOS'],
    license: '开源免费（GPL-3.0）',
    core: 'Xray-core / sing-box / Mihomo',
    summary: '老牌 Windows 代理图形客户端，支持多内核切换与多种协议订阅，社区教程丰富。',
    officialUrl: 'https://github.com/2dust/v2rayN',
    repoUrl: 'https://github.com/2dust/v2rayN',
    releaseUrl: 'https://github.com/2dust/v2rayN/releases',
    detailUrl: '/clients/v2rayn.html',
    storeNote: '请核对作者仓库为 2dust/v2rayN，下载前校验发布页说明。',
    lastChecked: '2026-12-20',
    badge: 'vN',
    color: '#4B4A46'
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    kind: '客户端',
    logo: '/assets/clients/v2rayng.png',
    logoSource: 'https://raw.githubusercontent.com/2dust/v2rayNG/master/V2rayNG/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png',
    platforms: ['Android'],
    license: '开源免费（GPL-3.0）',
    core: 'Xray-core / sing-box',
    summary: 'Android 端经典的轻量客户端，界面简洁，适合导入常规订阅与单节点链接。',
    officialUrl: 'https://github.com/2dust/v2rayNG',
    repoUrl: 'https://github.com/2dust/v2rayNG',
    releaseUrl: 'https://github.com/2dust/v2rayNG/releases',
    detailUrl: '/clients/v2rayng.html',
    storeNote: '官方发布位于 GitHub 2dust/v2rayNG 或 Google Play 官方条目。',
    lastChecked: '2026-12-20',
    badge: 'vG',
    color: '#6A655D'
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    kind: '客户端',
    logo: '/assets/clients/hiddify.svg',
    logoSource: 'https://raw.githubusercontent.com/hiddify/hiddify-app/main/assets/images/logo.svg',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    license: '开源免费（GPL-3.0）',
    core: 'sing-box',
    summary: '跨平台开源客户端，基于 sing-box 内核，界面现代，适合多端统一操作体验的新手用户。',
    officialUrl: 'https://hiddify.com/',
    repoUrl: 'https://github.com/hiddify/hiddify-app',
    releaseUrl: 'https://github.com/hiddify/hiddify-app/releases',
    detailUrl: '/clients/hiddify.html',
    storeNote: '支持 GitHub、部分平台应用商店安装，请认准 hiddify-app 仓库。',
    lastChecked: '2026-12-20',
    badge: 'HD',
    color: '#8C7A62'
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    kind: '客户端',
    logo: '/assets/clients/flclash.png',
    logoSource: 'https://raw.githubusercontent.com/chen08209/FlClash/main/assets/images/icon.png',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    license: '开源免费（GPL-3.0）',
    core: 'Mihomo（Clash.Meta）',
    summary: '采用 Flutter 构建的多平台 Clash 生态客户端，在 Android 与桌面端都有一致的规则管理体验。',
    officialUrl: 'https://github.com/chen08209/FlClash',
    repoUrl: 'https://github.com/chen08209/FlClash',
    releaseUrl: 'https://github.com/chen08209/FlClash/releases',
    detailUrl: '/clients/flclash.html',
    storeNote: '建议从 GitHub chen08209/FlClash Releases 获取最新安装包。',
    lastChecked: '2026-12-20',
    badge: 'FL',
    color: '#746D63'
  },
  {
    slug: 'nekobox',
    name: 'NekoBox',
    kind: '客户端',
    logo: '/assets/clients/nekobox.png',
    logoSource: 'https://github.com/MatsuriDayo.png?size=128',
    platforms: ['Android', 'Windows / Linux (历史版本 NekoRay)'],
    license: '开源免费（GPL-3.0）',
    core: 'sing-box',
    summary: 'Android 端功能全面的 sing-box 图形客户端，适合对路由规则与协议参数有进阶需求的用户。',
    officialUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
    repoUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
    releaseUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases',
    detailUrl: '/clients/nekobox.html',
    storeNote: '桌面端与移动端仓库分离，安装前注意核对项目维护状态与版本发布时间。',
    lastChecked: '2026-12-20',
    badge: 'NB',
    color: '#62615D'
  },
  {
    slug: 'mihomo',
    name: 'Mihomo',
    kind: '代理内核',
    logo: '/assets/clients/mihomo.png',
    logoSource: 'https://raw.githubusercontent.com/MetaCubeX/mihomo/Meta/docs/logo.png',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'OpenWrt'],
    license: '开源免费（GPL-3.0）',
    core: '独立代理内核（非图形客户端）',
    summary: '原 Clash.Meta，目前 Clash 生态最活跃的开源代理内核，被 Clash Verge Rev、FlClash 等客户端调用。',
    officialUrl: 'https://wiki.metacubex.one/',
    repoUrl: 'https://github.com/MetaCubeX/mihomo',
    releaseUrl: 'https://github.com/MetaCubeX/mihomo/releases',
    detailUrl: '/clients/mihomo.html',
    storeNote: '纯内核适合软路由/命令行用户；普通用户应配合图形客户端使用。',
    lastChecked: '2026-12-20',
    badge: 'MH',
    color: '#333333'
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    kind: '代理内核',
    logo: '/assets/clients/sing-box.svg',
    logoSource: 'https://sing-box.sagernet.org/assets/icon.svg',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'tvOS'],
    license: '开源免费（GPL-3.0）',
    core: '通用代理平台内核',
    summary: '高性能、跨平台的现代通用代理内核，也是 Hiddify、NekoBox 等多款客户端的底层核心。',
    officialUrl: 'https://sing-box.sagernet.org/',
    repoUrl: 'https://github.com/SagerNet/sing-box',
    releaseUrl: 'https://github.com/SagerNet/sing-box/releases',
    detailUrl: '/clients/sing-box.html',
    storeNote: '官方文档详尽，适合进阶配置与统一规则架构。',
    lastChecked: '2026-12-20',
    badge: 'SB',
    color: '#927D60'
  }
]
