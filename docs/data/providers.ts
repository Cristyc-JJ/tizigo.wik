export interface ProviderPlan {
  name: string
  billing: string
  price: string
  traffic: string
  multiplierNote: string
}

export interface ProviderArchive {
  slug: string
  name: string
  enName: string
  logo: string
  isPrimary?: boolean
  featuredTag?: string
  coupon?: string
  category: string[]
  status: '主推收录' | '已收录'
  summary: string
  monthlyRef: string
  lowestRef?: string
  trafficRef: string
  unitPriceRef: string
  lineType: string
  nodesCount: string
  regions: string[]
  clients: string[]
  hasMonthly: '是' | '否' | '待核实'
  bestFor: string
  caveats: string
  riskLevel: '低' | '中' | '待评估'
  score: number | null
  scoreNote: string
  sourceNote: string
  lastChecked: string
  officialUrl: string
  officialUrls?: string[]
  isSponsored: boolean
  plans: ProviderPlan[]
  pros: string[]
  cons: string[]
}

export const providers: ProviderArchive[] = [
  {
    slug: 'bianyuanjiedian',
    name: '边缘节点',
    enName: 'EdgeNova',
    logo: '/images/brands/bianyuanjiedian.webp',
    isPrimary: true,
    featuredTag: '全站唯一主推',
    coupon: '年付用券低至 ¥5.9/月（45G）',
    category: ['综合', '好用', '稳定', '高速', '便宜', '性价比', '新手', '月付', '年付', 'AI', '流媒体', '多设备', '节点'],
    status: '主推收录',
    summary: '全站唯一主推的全线 IPLC 专线梯子：提供 200+ 全球节点、全系 1x 流量倍率且不限同时在线设备数。除常规 120GB 月付（¥22/月）外，还提供「限时体验月付」（¥15/月）与最低折算 ¥5.9/月（45G 年付用券）入门档，同时备有不限时流量包，兼顾晚高峰稳定性、4K 影音与 AI 工具访问。',
    monthlyRef: '¥15/月（限时体验月付）· 常规 ¥22/月起',
    lowestRef: '¥5.9/月（45G 年付用券折算）',
    trafficRef: '45GB / 120GB / 200GB 不限时',
    unitPriceRef: '年付用券约 ¥0.13/GB 起',
    lineType: '全线 IPLC 专线（1x 倍率）',
    nodesCount: '200+ 全球节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '英国', '欧洲多国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'FlClash', 'Hiddify', 'sing-box'],
    hasMonthly: '是',
    bestFor: '全站首选：追求晚高峰稳定、不限设备、低价试水（¥15 体验月付）或长期低成本（¥5.9/月年付用券）的用户',
    caveats: '¥5.9/月（45G）为年付叠加优惠券折算价；首次试用建议优先选择 ¥15「限时体验月付」验证本地晚高峰表现。',
    riskLevel: '低',
    score: null,
    scoreNote: '站内主推收录（含推广合作）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc / jichangssr.vip）及最新套餐补充',
    lastChecked: '2026-12-20',
    officialUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    officialUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'
    ],
    isSponsored: true,
    plans: [
      { name: '限时体验月付', billing: '月付', price: '¥15/月', traffic: '体验配额（以官网结算页为准）', multiplierNote: '低门槛真实月付试水首选' },
      { name: '入门 45G 年付用券档', billing: '年付用券', price: '折合 ¥5.9/月', traffic: '45GB/月', multiplierNote: '吸引眼球的最低折算单月价，需叠加优惠券' },
      { name: '标准月付档', billing: '月付', price: '¥22/月', traffic: '120GB/月', multiplierNote: '全系 1x 流量倍率，不限设备' },
      { name: '限时年付档', billing: '年付', price: '¥89/年', traffic: '以官网实时页为准', multiplierNote: '高性价比长周期方案' },
      { name: '不限时流量包', billing: '一次性', price: '¥168', traffic: '200GB 累计', multiplierNote: '不按月重置，适合低频备用' }
    ],
    pros: [
      '全站唯一主推：既有 ¥15/月「限时体验月付」，也有 ¥5.9/月（45G 年付用券）超低入门折算',
      '全线 IPLC 专线，200+ 全球节点且统一 1x 倍率，不玩隐形扣费',
      '不限同时在线设备数，电脑、手机、平板可同时使用',
      '涵盖月付、年付与不限时流量包，覆盖新手试用、主力与备用全场景'
    ],
    cons: [
      '¥5.9/月 为年付用券折算价，不能与常规月付直接等同',
      '含推广合作关系，按本站披露规范已显式标注',
      '不同地区运营商晚高峰体验仍有差异，建议先用 ¥15 体验月付自测'
    ]
  },
  {
    slug: 'jilianyun',
    name: '极连云',
    enName: 'JiLianYun',
    logo: '/images/brands/jilianyun.webp',
    category: ['稳定', '高速', '性价比', '月付', '多设备', 'AI'],
    status: '已收录',
    summary: '采用全 IPLC 专线（最高 2.5Gbps 带宽）配合多站 BGP 中转架构，提供 150+ 节点、1x 倍率且不限同时使用客户端数量。套餐梯度完整，覆盖 100GB/月（¥18）到 1TB/月（¥122）及 600GB 不限时大包（¥399）。',
    monthlyRef: '¥18/月起（100GB）',
    trafficRef: '100GB–1TB/月 · 600GB 不限时',
    unitPriceRef: '约 ¥0.12–¥0.18/GB',
    lineType: '全 IPLC 专线 + BGP 中转',
    nodesCount: '150+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'FlClash', 'sing-box'],
    hasMonthly: '是',
    bestFor: '需要大流量梯度、不限设备数或高带宽专线备选的用户',
    caveats: '不限时大包单笔金额较高（¥399），建议先从 ¥18 月付档体验后再考虑升级。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    isSponsored: true,
    plans: [
      { name: '基础月付档', billing: '月付', price: '¥18/月', traffic: '100GB/月', multiplierNote: '1x 倍率，不限设备' },
      { name: '超大流量月付档', billing: '月付', price: '¥122/月', traffic: '1TB/月', multiplierNote: '适合重度多端/大文件场景' },
      { name: '不限时大包', billing: '一次性', price: '¥399', traffic: '600GB 累计', multiplierNote: '不按月清零' }
    ],
    pros: ['套餐梯度极其完整，从轻度到 1TB 都有对应档位', '统一 1x 流量倍率且不限客户端数量', '全 IPLC + 多站 BGP 混合架构'],
    cons: ['高阶套餐与不限时包单价偏高', '建议先以月付测试晚高峰稳定性']
  },
  {
    slug: 'guangnianti',
    name: '光年梯',
    enName: 'Lightyear',
    logo: '/images/brands/guangnianti.webp',
    coupon: '8 折优惠码：GNT80',
    category: ['高速', '稳定', '月付', 'AI', '多设备', '节点'],
    status: '已收录',
    summary: '主打全程 IPLC 物理专线（最高 2.5Gbps）并提供独享私人专线选项。协议栈现代化，全面支持 VLESS、Trojan 与 Hysteria2，120+ 节点统一 1x 倍率且不限设备数，起步月付 ¥18（110GB/月），支持 8 折码 GNT80。',
    monthlyRef: '¥18/月起（用码 GNT80 享 8 折）',
    trafficRef: '110GB/月起',
    unitPriceRef: '约 ¥0.13–¥0.16/GB',
    lineType: '全程 IPLC 物理专线',
    nodesCount: '120+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'Hiddify', 'sing-box'],
    hasMonthly: '是',
    bestFor: '关注现代协议（VLESS / Hysteria2）与不限设备数的进阶用户',
    caveats: 'Hysteria2 等新协议需配合支持该协议的较新版本客户端或 sing-box / Mihomo 内核使用。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    isSponsored: true,
    plans: [
      { name: '起步月付档', billing: '月付', price: '¥18/月（码后约 ¥14.4）', traffic: '110GB/月', multiplierNote: '统一 1x 倍率，支持 GNT80' }
    ],
    pros: ['支持 VLESS、Trojan、Hysteria2 现代协议栈', '120+ 节点统一 1x 倍率，不限设备数', '支持 8 折优惠码 GNT80'],
    cons: ['优惠码有效期与适用档位需以结算页为准', '部分旧版客户端不支持 Hysteria2']
  },
  {
    slug: 'sujie',
    name: '速界',
    enName: 'SpeedWorld',
    logo: '/images/brands/sujie.webp',
    category: ['高速', '稳定', '月付', '年付', '流媒体', '多设备'],
    status: '已收录',
    summary: '主打 IEPL 企业级专线与低丢包跨服游戏/影音优化，拥有 160+ 节点，支持 Windows、macOS、移动端及 PS/Xbox 主机加速。月付、季付、半年付、年付四周期价格公开完整，起步极速版 150GB/月（¥25，活动起步记录 ¥15/月起）。',
    monthlyRef: '¥25/月（活动记录 ¥15/月起）',
    trafficRef: '150GB/月起',
    unitPriceRef: '约 ¥0.10–¥0.17/GB',
    lineType: 'IEPL 企业级专线',
    nodesCount: '160+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'PS/Xbox 主机'],
    hasMonthly: '是',
    bestFor: '关注跨服游戏低丢包、主机加速与影音体验的用户',
    caveats: '¥15/月为活动记录价，常规极速版月付参考 ¥25，请以下单页面实时报价为准。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    isSponsored: true,
    plans: [
      { name: '极速版月付', billing: '月付', price: '¥25/月（活动记录 ¥15/月起）', traffic: '150GB/月', multiplierNote: '月/季/半年/年四周期齐全' }
    ],
    pros: ['月/季/半年/年四周期价格透明', '160+ 节点覆盖游戏与影音常见地区', '支持主流桌面/移动端及部分主机加速'],
    cons: ['常规月付门槛略高于入门档', '主机加速需搭配路由器/旁路由环境']
  },
  {
    slug: 'kuaili',
    name: '快狸',
    enName: 'KuaiLi',
    logo: '/images/brands/kuaili.webp',
    category: ['新手', '便宜', '月付', '性价比', '好用'],
    status: '已收录',
    summary: '采用 BGP 三网优化中转搭配专线备份，提供 140+ 节点且不限同时在线设备数。主打新手友好与低门槛月付试错：月享小包 50GB 仅 ¥15/月，另设 100GB（¥22）、250GB（¥35）与 500GB（¥95）多档月付。',
    monthlyRef: '¥15/月起（50GB）',
    trafficRef: '50GB / 100GB / 250GB / 500GB',
    unitPriceRef: '约 ¥0.14–¥0.30/GB',
    lineType: 'BGP 三网优化中转 + 专线备份',
    nodesCount: '140+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG'],
    hasMonthly: '是',
    bestFor: '预算控制敏感、喜欢小包月付试错的新手用户',
    caveats: '50GB 小包适合查资料与办公，若经常看 1080P/4K 视频建议选择 100GB 以上档位。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    isSponsored: true,
    plans: [
      { name: '月享小包', billing: '月付', price: '¥15/月', traffic: '50GB/月', multiplierNote: '低门槛试错，不限设备' },
      { name: '标准月付', billing: '月付', price: '¥22/月', traffic: '100GB/月', multiplierNote: '适合日常办公学习' },
      { name: '进阶月付', billing: '月付', price: '¥35/月', traffic: '250GB/月', multiplierNote: '适合较高频使用' },
      { name: '大流量月付', billing: '月付', price: '¥95/月', traffic: '500GB/月', multiplierNote: '适合多端重度流量' }
    ],
    pros: ['提供低至 ¥15/月的真实月付小包', '多档流量阶梯清晰，不限同时在线设备数', 'BGP 三网优化中转 + 专线备份'],
    cons: ['入门档流量为 50GB，高频影音可能不够用', '50GB 档折合单 GB 价格高于中大流量档']
  },
  {
    slug: 'kexinyun',
    name: '可信云',
    enName: 'Kosing Cloud',
    logo: '/images/brands/kexinyun.webp',
    category: ['便宜', '性价比', '月付', '年付', 'AI'],
    status: '已收录',
    summary: '定位隐私优先的 IEPL 专线机场，支持 VLESS 与 Trojan 现代协议，强调无日志记录与高强度加密。提供 110+ 节点，明确月付 ¥15 起（60GB/月），并有 150GB（¥25）、300GB（¥50）、600GB（¥100）及 ¥96 轻量年付档。',
    monthlyRef: '¥15/月起（60GB）',
    trafficRef: '60GB–600GB/月 · ¥96 年付档',
    unitPriceRef: '约 ¥0.16–¥0.25/GB',
    lineType: 'IEPL 专线',
    nodesCount: '110+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Hiddify', 'sing-box'],
    hasMonthly: '是',
    bestFor: '关注隐私保护与 VLESS/Trojan 现代协议的轻中度用户',
    caveats: '隐私策略属服务商公开声明，本站未做独立安全审计。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    isSponsored: true,
    plans: [
      { name: '入门月付档', billing: '月付', price: '¥15/月', traffic: '60GB/月', multiplierNote: '支持 VLESS / Trojan' },
      { name: '常用月付档', billing: '月付', price: '¥25/月', traffic: '150GB/月', multiplierNote: '均衡日常档位' },
      { name: '大流量档', billing: '月付', price: '¥50 / ¥100', traffic: '300GB / 600GB', multiplierNote: '适合高频用户' },
      { name: '轻量年付档', billing: '年付', price: '¥96/年', traffic: '以官网说明为准', multiplierNote: '低年费备用选择' }
    ],
    pros: ['明确支持 ¥15/月 真实月付（60GB）', '支持 VLESS 与 Trojan 协议', '另有 ¥96 轻量年付档'],
    cons: ['“无日志”为商家声明，未经过第三方审计', '建议月付测试后再决定是否转年付']
  },
  {
    slug: 'yunjiexian',
    name: '云界线',
    enName: 'YunJieXian',
    logo: '/images/brands/yunjiexian.webp',
    coupon: '7 折优惠码：yjx888',
    category: ['便宜', '性价比', '月付', '节点'],
    status: '已收录',
    summary: '提供 IEPL 基础专线与 120+ 节点，采用 Shadowsocks / Trojan 协议。月付原价 ¥22 起，使用 7 折优惠码 yjx888 后约 ¥15.40/月起，定位于轻量日常浏览或第二条备用专线。',
    monthlyRef: '¥22/月（码后约 ¥15.40/月起）',
    trafficRef: '以官网档位为准',
    unitPriceRef: '待核实',
    lineType: 'IEPL 基础专线',
    nodesCount: '120+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN'],
    hasMonthly: '是',
    bestFor: '寻找轻量日常浏览或低成本备用专线的用户',
    caveats: '优惠码 yjx888 是否支持续费或仅限首购请以官网结算页提示为准。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    isSponsored: true,
    plans: [
      { name: '基础专线月付', billing: '月付', price: '¥22/月（7 折码后约 ¥15.4）', traffic: '以官网为准', multiplierNote: '优惠码：yjx888' }
    ],
    pros: ['兼容常见的 Shadowsocks / Trojan 协议', '7 折码后入门价约 ¥15.4/月', '适合作为第二条备用订阅'],
    cons: ['详细各档流量与倍率需下单前核对官网说明']
  },
  {
    slug: 'dalaoyun',
    name: '大佬云',
    enName: 'DaLaoYun',
    logo: '/images/brands/dalaoyun.webp',
    coupon: '7 折优惠码：dly88',
    category: ['多设备', '稳定', '月付', '节点', '流媒体'],
    status: '已收录',
    summary: '采用多线 IEPL 专线与多地 BGP 节点融合架构，拥有 180+ 全球节点，支持家庭与多终端同时在线共享。月付原价 ¥23 起，配合 7 折码 dly88 折后约 ¥16.10/月起。',
    monthlyRef: '¥23/月（码后约 ¥16.10/月起）',
    trafficRef: '以官网档位为准',
    unitPriceRef: '待核实',
    lineType: '多线 IEPL + 多地 BGP',
    nodesCount: '180+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '欧洲'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'FlClash'],
    hasMonthly: '是',
    bestFor: '重视节点数量丰富度与家庭多终端共享的用户',
    caveats: '并发与公平使用条款请在购买前查看官网说明，避免多地异常共享。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    isSponsored: true,
    plans: [
      { name: '起步月付档', billing: '月付', price: '¥23/月（7 折码后约 ¥16.1）', traffic: '以官网为准', multiplierNote: '优惠码：dly88' }
    ],
    pros: ['180+ 节点覆盖较广', '多线 IEPL 与 BGP 融合架构', '适合家庭多端同时在线场景'],
    cons: ['各档流量明细与倍率需结合官网确认']
  },
  {
    slug: 'huanqiuti',
    name: '环球梯',
    enName: 'HuanQiuTi',
    logo: '/images/brands/huanqiuti.webp',
    coupon: '7 折优惠码：HQ66',
    category: ['新手', '便宜', '月付', '好用'],
    status: '已收录',
    summary: '采用 BGP 中转结合 IEPL 专线架构，覆盖 100+ 主流热门地区节点，定位上手简单、适合首次尝试与轻办公场景。月付原价 ¥22 起，使用 7 折码 HQ66 后约 ¥15.40/月起。',
    monthlyRef: '¥22/月（码后约 ¥15.40/月起）',
    trafficRef: '以官网档位为准',
    unitPriceRef: '待核实',
    lineType: 'BGP 中转 + IEPL 专线',
    nodesCount: '100+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    hasMonthly: '是',
    bestFor: '初次接触代理工具、主打轻办公与常规浏览的用户',
    caveats: '使用优惠码 HQ66 前请确认活动是否仍在有效期。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    isSponsored: true,
    plans: [
      { name: '入门月付档', billing: '月付', price: '¥22/月（7 折码后约 ¥15.4）', traffic: '以官网为准', multiplierNote: '优惠码：HQ66' }
    ],
    pros: ['热门地区 100+ 节点，列表精简好上手', 'BGP + IEPL 组合架构', '7 折后月付门槛约 ¥15.4'],
    cons: ['冷门地区覆盖相对有限']
  },
  {
    slug: 'shandianshu',
    name: '闪电鼠',
    enName: 'ShanDianShu',
    logo: '/images/brands/shandianshu.webp',
    coupon: '7 折优惠码：sd88',
    category: ['稳定', '月付', '流媒体', 'AI'],
    status: '已收录',
    summary: '主打 IEPL 双入口冗余专线架构，降低单入口故障对日常办公与 4K 流媒体的影响。提供 110+ 节点，月付原价 ¥22 起，配合 7 折优惠码 sd88 折后约 ¥15.40/月起。',
    monthlyRef: '¥22/月（码后约 ¥15.40/月起）',
    trafficRef: '以官网档位为准',
    unitPriceRef: '待核实',
    lineType: 'IEPL 双入口冗余专线',
    nodesCount: '110+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'FlClash'],
    hasMonthly: '是',
    bestFor: '重视入口容灾冗余、关注办公与视频稳定性的用户',
    caveats: '实际容灾切换体验受客户端测速间隔和本地网络影响。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    isSponsored: true,
    plans: [
      { name: '冗余专线月付', billing: '月付', price: '¥22/月（7 折码后约 ¥15.4）', traffic: '以官网为准', multiplierNote: '优惠码：sd88' }
    ],
    pros: ['双入口冗余设计降低单点故障影响', '110+ 节点覆盖主流地区', '7 折码后价格亲民'],
    cons: ['优惠码与具体套餐流量请以官网结算页为准']
  },
  {
    slug: 'liulianyun',
    name: '榴莲云',
    enName: 'LiuLianYun',
    logo: '/images/brands/liulianyun.webp',
    coupon: '7 折优惠码：ll88',
    category: ['流媒体', '月付', '稳定', '节点'],
    status: '已收录',
    summary: '采用 IPLC / IEPL 组合专线，提供 120+ 节点，地区分布均衡，侧重高清流媒体与日常浏览。月付原价 ¥24 起，使用 7 折码 ll88 后约 ¥16.80/月起。',
    monthlyRef: '¥24/月（码后约 ¥16.80/月起）',
    trafficRef: '以官网档位为准',
    unitPriceRef: '待核实',
    lineType: 'IPLC / IEPL 组合专线',
    nodesCount: '120+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'Stash', 'v2rayN'],
    hasMonthly: '是',
    bestFor: '侧重高清流媒体播放与地区均衡覆盖的用户',
    caveats: '访问注册页面时请留意浏览器 HTTPS 安全状态与最新官方域名。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    isSponsored: true,
    plans: [
      { name: '组合专线月付', billing: '月付', price: '¥24/月（7 折码后约 ¥16.8）', traffic: '以官网为准', multiplierNote: '优惠码：ll88' }
    ],
    pros: ['IPLC / IEPL 组合专线架构', '120+ 节点地区分布均衡', '支持 7 折优惠码 ll88'],
    cons: ['原价门槛在同组中略高（¥24/月）', '具体流媒体可用性仍随平台策略波动']
  },
  {
    slug: 'shenxingjiasu',
    name: '神行加速',
    enName: 'ShenXing',
    logo: '/images/brands/shenxingjiasu.webp',
    coupon: '7 折优惠码：sx0077',
    category: ['月付', '稳定', '新手', '多设备'],
    status: '已收录',
    summary: '采用 IEPL 智能选路专线，针对移动蜂窝网络与 Wi-Fi 频繁切换场景做连接优化，覆盖 100+ 主流节点。月付原价 ¥23 起，使用 7 折优惠码 sx0077 后约 ¥16.10/月起。',
    monthlyRef: '¥23/月（码后约 ¥16.10/月起）',
    trafficRef: '以官网档位为准',
    unitPriceRef: '待核实',
    lineType: 'IEPL 智能选路专线',
    nodesCount: '100+ 节点',
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    clients: ['Shadowrocket', 'Stash', 'FlClash', 'v2rayNG', 'Hiddify'],
    hasMonthly: '是',
    bestFor: '经常在手机流量与 Wi-Fi 之间切换的通勤与移动办公用户',
    caveats: '移动切换体验也受手机系统省电策略与客户端按需连接设置影响。',
    riskLevel: '待评估',
    score: null,
    scoreNote: '基础资料已收录（未做本站独立测速）',
    sourceNote: '站长自有站群公开资料（fanqiangjichang.cc）',
    lastChecked: '2026-12-20',
    officialUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    isSponsored: true,
    plans: [
      { name: '智能专线月付', billing: '月付', price: '¥23/月（7 折码后约 ¥16.1）', traffic: '以官网为准', multiplierNote: '优惠码：sx0077' }
    ],
    pros: ['针对移动网络与 Wi-Fi 切换做连接优化', 'IEPL 智能选路专线架构', '支持 7 折优惠码 sx0077'],
    cons: ['节点总数相对精简（100+）']
  }
]

export const verifiedCriteria = [
  { key: '真实月付', desc: '优先核查是否提供无捆绑的真实月付入口（如边缘节点 ¥15 限时体验月付）。' },
  { key: '线路透明', desc: '区分公网直连、BGP 中转与 IEPL/IPLC 专线，并明确节点倍率规则。' },
  { key: '口径区分', desc: '明确区分「真实月付价」与「年付用券折算价」（如 ¥5.9/月 45G 年付用券）。' },
  { key: '客户端兼容', desc: '确认订阅是否支持 Mihomo / Clash Verge Rev、sing-box 或 Shadowrocket。' },
  { key: '披露透明', desc: '所有推广注册链接统一使用 rel="sponsored noopener noreferrer" 并显式标注。' }
]

export function pickProviderUrl(provider: ProviderArchive): string {
  const urls = provider.officialUrls
  if (urls && urls.length > 0) {
    return urls[Math.floor(Math.random() * urls.length)]
  }
  return provider.officialUrl
}
