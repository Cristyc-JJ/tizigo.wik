export interface AiToolItem {
  slug: string
  name: string
  vendor: string
  logo: string
  logoSource: string
  officialUrl: string
  detailUrl: string
  regionNote: string
  networkFocus: string
  summary: string
  commonIssues: string[]
  lastChecked: string
  badge: string
  color: string
}

export const aiTools: AiToolItem[] = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    logo: '/assets/ai/chatgpt.svg',
    logoSource: 'https://cdn.oaistatic.com/assets/favicon-l4nq08hd.svg',
    officialUrl: 'https://chatgpt.com/',
    detailUrl: '/ai/chatgpt.html',
    regionNote: '需位于 OpenAI 支持的地区列表内',
    networkFocus: '出口 IP 稳定性、浏览器/App 同出口分流、WebSocket 长连接',
    summary: '综合型对话、写作、推理与代码辅助 AI 工具，对网络出口地区和 IP 风控相对敏感。',
    commonIssues: ['提示地区不支持', '频繁人机验证或风控拦截', '回答中途断流或无法发送语音'],
    lastChecked: '2026-12-20',
    badge: 'CG',
    color: '#333333'
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    vendor: 'Google',
    logo: '/assets/ai/gemini.svg',
    logoSource: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg',
    officialUrl: 'https://gemini.google.com/',
    detailUrl: '/ai/gemini.html',
    regionNote: '与 Google 账号关联地区及当前出口地区均有关',
    networkFocus: 'DNS 解析一致性、Google 全家桶域名统一分流',
    summary: 'Google 推出的多模态 AI 助手，与 Docs、Gmail、Search 生态联动紧密。',
    commonIssues: ['提示所在地区暂不支持', '登录账号后地区判断与 IP 不一致', '多账号切换出现验证'],
    lastChecked: '2026-12-20',
    badge: 'GM',
    color: '#6A655D'
  },
  {
    slug: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    logo: '/assets/ai/claude.ico',
    logoSource: 'https://claude.ai/favicon.ico',
    officialUrl: 'https://claude.ai/',
    detailUrl: '/ai/claude.html',
    regionNote: '对支持地区与账号注册环境审核严格',
    networkFocus: '固定单地区出口、避免短时间跨国家频繁跳节点',
    summary: '以长文本理解、写作润色与软件工程能力见长的 AI 工具。',
    commonIssues: ['地区限制提示', '高风险共享 IP 导致无法登录或验证失败', 'API 与网页版需保持一致分流'],
    lastChecked: '2026-12-20',
    badge: 'CL',
    color: '#927D60'
  },
  {
    slug: 'deepseek',
    name: 'DeepSeek',
    vendor: 'DeepSeek',
    logo: '/assets/ai/deepseek.ico',
    logoSource: 'https://www.deepseek.com/favicon.ico',
    officialUrl: 'https://chat.deepseek.com/',
    detailUrl: '/ai/deepseek.html',
    regionNote: '中国大陆可直连访问',
    networkFocus: '建议在客户端规则中走直连（DIRECT），减少无谓延迟与流量消耗',
    summary: '国产开源生态代表性大模型平台，适合中文问答、推理与本地/API 集成。',
    commonIssues: ['误走海外全局代理导致访问变慢', '高峰期服务端繁忙提示'],
    lastChecked: '2026-12-20',
    badge: 'DS',
    color: '#58554F'
  },
  {
    slug: 'perplexity',
    name: 'Perplexity',
    vendor: 'Perplexity AI',
    logo: '/assets/ai/perplexity.ico',
    logoSource: 'https://www.perplexity.ai/favicon.ico',
    officialUrl: 'https://www.perplexity.ai/',
    detailUrl: '/ai/perplexity.html',
    regionNote: '海外直访服务，国内网络环境通常需代理',
    networkFocus: '稳定 HTTPS 连接与正常 DNS 解析',
    summary: '强调实时检索与来源引用的 AI 问答引擎，适合资料初筛与交叉核查。',
    commonIssues: ['人机校验循环', '页面资源加载不全或搜索超时'],
    lastChecked: '2026-12-20',
    badge: 'PX',
    color: '#464542'
  },
  {
    slug: 'grok',
    name: 'Grok',
    vendor: 'xAI',
    logo: '/assets/ai/grok.ico',
    logoSource: 'https://x.ai/favicon.ico',
    officialUrl: 'https://grok.com/',
    detailUrl: '/ai/grok.html',
    regionNote: '海外网络环境访问，与 X 生态关联',
    networkFocus: '与 x.com 相关域名保持同一代理组',
    summary: 'xAI 推出的实时信息与多模态 AI 工具，支持独立网页与 X 平台内入口。',
    commonIssues: ['登录状态与 X 域名分流不一致', '地区不可用或加载缓慢'],
    lastChecked: '2026-12-20',
    badge: 'GK',
    color: '#7A746A'
  },
  {
    slug: 'google-ai-studio',
    name: 'Google AI Studio',
    vendor: 'Google',
    logo: '/assets/ai/google-ai-studio.png',
    logoSource: 'https://www.gstatic.com/aistudio/ai_studio_favicon_2_32x32.png',
    officialUrl: 'https://aistudio.google.com/',
    detailUrl: '/ai/google-ai-studio.html',
    regionNote: '仅面向官方支持的地区开放',
    networkFocus: '统一 Google AI 与 API 端点分流，避免 CLI/脚本漏代理',
    summary: '面向开发者调试 Gemini 模型、管理 Prompt 与 API Key 的官方工作台。',
    commonIssues: ['终端未配置代理导致 API 超时', '账号地区与当前节点不一致'],
    lastChecked: '2026-12-20',
    badge: 'AS',
    color: '#8B7A62'
  },
  {
    slug: 'microsoft-copilot',
    name: 'Microsoft Copilot',
    vendor: 'Microsoft',
    logo: '/assets/ai/microsoft-copilot.ico',
    logoSource: 'https://copilot.microsoft.com/favicon.ico',
    officialUrl: 'https://copilot.microsoft.com/',
    detailUrl: '/ai/microsoft-copilot.html',
    regionNote: '按微软账号与当前网络出口所在地区提供功能',
    networkFocus: '区分微软办公直连域名与 Copilot 海外域名',
    summary: '微软生态内置的 AI 助手，集成于 Edge、Windows 与 Microsoft 365 体验中。',
    commonIssues: ['打开后自动跳转到其他地区版本', '登录态反复失效'],
    lastChecked: '2026-12-20',
    badge: 'CP',
    color: '#62615D'
  }
]
