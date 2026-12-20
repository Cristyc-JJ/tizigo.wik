export interface RevisionItem {
  date: string
  area: string
  summary: string
  link: string
}

export const revisions: RevisionItem[] = [
  {
    date: '2026-12-20',
    area: '品牌资料库',
    summary: '完成第二阶段 12 家真实品牌 Logo、简介、套餐与推广链接导入；全站唯一主推边缘节点（限时体验月付 ¥15/月、年付用券低至 ¥5.9/月 45G）。',
    link: '/reviews/bianyuanjiedian.html'
  },
  {
    date: '2026-12-20',
    area: '视觉升级',
    summary: '全站切换为 V1.2 Champagne Editorial 香槟银灰编辑部视觉体系。',
    link: '/'
  },
  {
    date: '2026-12-20',
    area: '年度专题',
    summary: '新增 2026 年度梯子总结与 2027 梯子选购前瞻，明确区分年度复盘与未来趋势判断。',
    link: '/annual/2026/'
  },
  {
    date: '2026-12-20',
    area: '客户端中心',
    summary: '整理 Clash Verge Rev、Shadowrocket、Stash、v2rayN、v2rayNG、Hiddify、FlClash、NekoBox 及 Mihomo/sing-box 官方入口。',
    link: '/clients/'
  },
  {
    date: '2026-12-20',
    area: 'AI 工具中心',
    summary: '上线 ChatGPT、Gemini、Claude、DeepSeek、Perplexity、Grok、Google AI Studio、Microsoft Copilot 官方入口与网络排查说明。',
    link: '/ai/'
  },
  {
    date: '2026-12-20',
    area: '实用工具',
    summary: '发布本地交互工具：真实每 GB 单价计算器、月度流量估算器与月付/年付风险对比器（纯前端运行，不上传数据）。',
    link: '/tools/'
  },
  {
    date: '2026-12-20',
    area: '透明度',
    summary: '公开测评方法、数据核验规则与推广披露页面，所有未实测项目统一标记「待核实」。',
    link: '/about/methodology.html'
  }
]
