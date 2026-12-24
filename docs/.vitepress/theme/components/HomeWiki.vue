<script setup lang="ts">
import RankingTable from './RankingTable.vue'
import WikiFaq from './WikiFaq.vue'
import { revisions } from '../../../data/revisions'
import { clients } from '../../../data/clients'
import { aiTools } from '../../../data/ai-tools'

import { providers, pickProviderUrl } from '../../../data/providers'

const primaryBrand = providers.find((p) => p.isPrimary)!

function onPrimaryClick(e: MouseEvent) {
  const el = e.currentTarget as HTMLAnchorElement | null
  if (el) el.href = pickProviderUrl(primaryBrand)
}

const budgetTiers = [
  { range: '入门轻度（约 ¥6–¥12/月）', fit: '查资料、邮件、备用订阅', check: '警惕仅限年付的折算低价与高倍率节点', link: '/guide/budget/' },
  { range: '主流均衡（约 ¥15–¥30/月）', fit: '日常办公、学习、常规影音', check: '优先选有真实月付、BGP 中转、规则透明', link: '/guide/best/' },
  { range: '进阶稳定（约 ¥30–¥60+/月）', fit: '晚高峰低抖动、远程开发、多设备', check: '核实线路是否真专线、并发设备限制', link: '/guide/stability/' },
  { range: '大流量 / 按量备用', fit: '高频视频或低频不限时备用', check: '先算每 GB 真实单价，控制预付周期风险', link: '/guide/value/' }
]

const needLinks = [
  { title: '好用梯子推荐', desc: '按月付、透明与长期省心筛选', href: '/guide/best/' },
  { title: '稳定梯子推荐', desc: '晚高峰判断标准与自测法', href: '/guide/stability/' },
  { title: '高速梯子推荐', desc: '区分峰值带宽、延迟与抖动', href: '/guide/speed/' },
  { title: '便宜梯子推荐', desc: '低价档位避坑与小流量方案', href: '/guide/budget/' },
  { title: '性价比梯子', desc: '算清每 GB 真实单价与倍率', href: '/guide/value/' },
  { title: '新手购买指南', desc: '第一次买梯子怎么选', href: '/guide/beginners/' },
  { title: '月付梯子推荐', desc: '低试错成本的周期选择', href: '/guide/monthly/' },
  { title: '年付梯子推荐', desc: '长周期回本与风险控制', href: '/guide/annual/' },
  { title: 'AI 场景选购', desc: 'ChatGPT/Gemini/Claude 网络要点', href: '/guide/ai/' },
  { title: '流媒体梯子', desc: '码率、流量与地区节点常识', href: '/guide/streaming/' },
  { title: '多设备选购', desc: '家庭多端与并发规则说明', href: '/guide/multi-device/' },
  { title: '梯子节点选型', desc: '地区、数量、倍率怎么看', href: '/guide/nodes/' }
]

const homeFaq = [
  {
    q: '2026 年梯子推荐该看什么？',
    a: '先明确用途与预算，再核查四件事：是否有真实月付、线路说法是否具体、节点流量倍率是否写明、是否具备公开核验日期与风险提示。不要只看首页大字榜单或低至年付折算价。'
  },
  {
    q: '为什么本站部分品牌档案显示「待核实」且没有评分？',
    a: '梯子GO 坚持不伪造测速结果、不编造主观打分、不虚构未核实的套餐价格。缺少实测样本与公开来源的数据统一标注「待核实」，并保持评分留空。'
  },
  {
    q: '2027 梯子选购指南是确定结论吗？',
    a: '不是。2027 专题中涉及行业趋势、客户端生态与 AI 网络需求变化的内容，均明确标注为「趋势判断 / 预测」，选购时仍应以实际使用当下的服务状态为准。'
  },
  {
    q: '梯子、VPN 和代理客户端有什么区别？',
    a: '「梯子」是中文互联网对跨境代理工具或服务的统称；VPN 通常把设备全部流量导入单一隧道；代理客户端（如 Clash Verge Rev、Shadowrocket）负责加载规则并分流，底层由 Mihomo、sing-box 等代理内核执行。'
  },
  {
    q: '第一次买梯子要不要直接买年付？',
    a: '不建议。预付费服务存在线路波动和运营变动风险，首次购买应优先选择真实月付，经过晚高峰自测一周以上再决定是否续费或调整周期。'
  },
  {
    q: '梯子一定能解锁所有 AI 工具吗？',
    a: '不能承诺。ChatGPT、Claude、Gemini 等平台会动态调整支持地区与风控策略，即便使用同一地区的节点，共享 IP 仍可能出现验证或地区限制提示。'
  }
]
</script>

<template>
  <div class="tz-home">
    <!-- Hero + 核心结论区 -->
    <section class="tz-hero">
      <div class="tz-container">
        <div class="tz-hero-kicker">
          <span class="tz-tag">tizigo.wiki · Champagne Editorial</span>
          <span class="tz-tag tz-tag-accent">最近核验：2026-12-20</span>
        </div>
        <h1>2026—2027 梯子推荐指南：排行榜、品牌评测与选购知识百科</h1>
        <p class="tz-hero-sub">
          从梯子推荐、套餐价格、节点线路到客户端使用，帮助用户了解不同梯子服务的特点、限制和选购方法。让每一次梯子选择，都有清晰的依据。
        </p>

        <div class="tz-quick-strip" aria-label="快捷分类导航">
          <a href="/ranking/">排行榜</a>
          <a href="/guide/best/">好用梯子</a>
          <a href="/guide/stability/">稳定梯子</a>
          <a href="/guide/speed/">高速梯子</a>
          <a href="/guide/budget/">便宜梯子</a>
          <a href="/guide/value/">性价比</a>
          <a href="/guide/beginners/">新手指南</a>
          <a href="/guide/monthly/">月付</a>
          <a href="/guide/ai/">AI 工具</a>
          <a href="/clients/">客户端</a>
          <a href="/network/">技术百科</a>
          <a href="/troubleshooting/">故障排查</a>
          <a href="/tools/">单价计算器</a>
        </div>

        <div class="tz-conclusion-grid">
          <div class="tz-spotlight-card">
            <div class="tz-spotlight-head">
              <img :src="primaryBrand.logo" :alt="`${primaryBrand.name} Logo`" class="tz-spotlight-logo" width="52" height="52" />
              <div>
                <div class="tz-spotlight-badges">
                  <span class="tz-tag tz-tag-accent">全站唯一主推</span>
                  <span class="tz-tag tz-tag-muted">全线 IPLC 专线 · 1x 倍率 · 不限设备</span>
                </div>
                <div class="tz-spotlight-title">{{ primaryBrand.name }} <span>{{ primaryBrand.enName }}</span></div>
              </div>
            </div>
            <p class="tz-spotlight-desc">
              {{ primaryBrand.summary }}
            </p>
            <div class="tz-spotlight-prices">
              <div class="tz-price-pill">
                <span class="tz-pill-label">最低折算吸睛档</span>
                <strong>¥5.9 / 月 · 45G</strong>
                <small>年付用券折算</small>
              </div>
              <div class="tz-price-pill">
                <span class="tz-pill-label">限时体验月付</span>
                <strong>¥15 / 月</strong>
                <small>真实月付低门槛试水</small>
              </div>
              <div class="tz-price-pill">
                <span class="tz-pill-label">标准月付 / 不限时</span>
                <strong>¥22/月 · ¥168/200G</strong>
                <small>200+ 节点不限设备</small>
              </div>
            </div>
            <div class="tz-hero-actions">
              <a class="tz-btn tz-btn-primary" :href="primaryBrand.officialUrl" target="_blank" rel="sponsored noopener noreferrer" @click="onPrimaryClick" @auxclick="onPrimaryClick">直达边缘节点官网 ↗</a>
              <a class="tz-btn tz-btn-secondary" :href="`/reviews/${primaryBrand.slug}.html`">查看完整评测</a>
              <a class="tz-btn tz-btn-secondary" href="/ranking/">12 家横向对比</a>
            </div>
          </div>
          <aside class="tz-conclusion-side">
            <div class="tz-stat-row">
              <div><strong>12</strong><span>已收录真实品牌</span></div>
              <div><strong>10</strong><span>客户端/内核档案</span></div>
              <div><strong>8</strong><span>AI 工具官方入口</span></div>
              <div><strong>1</strong><span>全站唯一主推</span></div>
            </div>
            <p class="tz-side-note">
              透明度原则：本站仅主推<strong>边缘节点</strong>，推广链接统一标注 <code>rel="sponsored"</code>，折算价与真实月付分开说明。<a href="/about/disclosure.html">阅读推广披露 →</a>
            </p>
          </aside>
        </div>
      </div>
    </section>

    <!-- 梯子推荐排行榜 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-section-head">
          <h2>梯子推荐排行榜与选型档案</h2>
          <a class="tz-section-more" href="/ranking/">完整排行榜与筛选方法 →</a>
        </div>
        <RankingTable />
      </div>
    </section>

    <!-- 好用梯子推荐 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-section-head">
          <h2>好用梯子推荐：四条核验底线</h2>
          <a class="tz-section-more" href="/guide/best/">查看完整好用梯子指南 →</a>
        </div>
        <div class="tz-four-grid">
          <div class="tz-four-item">
            <div class="tz-four-num">01</div>
            <h3>支持真实月付</h3>
            <p>不强制季付或年付才能试水，把首次尝试的资金风险控制在一个月以内。</p>
          </div>
          <div class="tz-four-item">
            <div class="tz-four-num">02</div>
            <h3>线路说明具体</h3>
            <p>明确写清公网直连、BGP 中转或 IEPL/IPLC 专线，避免空洞营销词。</p>
          </div>
          <div class="tz-four-item">
            <div class="tz-four-num">03</div>
            <h3>流量与倍率透明</h3>
            <p>公开各节点倍率、重置周期与超额规则，方便用真实单价横向比较。</p>
          </div>
          <div class="tz-four-item">
            <div class="tz-four-num">04</div>
            <h3>兼容主流客户端</h3>
            <p>支持 Mihomo / Clash Verge Rev、sing-box 或 Shadowrocket 等常见格式。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 按预算选择梯子 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-section-head">
          <h2>按预算选择梯子</h2>
          <a class="tz-section-more" href="/guide/pricing-analysis.html">梯子套餐价格分析 →</a>
        </div>
        <div class="tz-table-wrap">
          <table class="tz-table">
            <thead>
              <tr>
                <th>预算档位</th>
                <th>典型适用需求</th>
                <th>下单前重点核查</th>
                <th>对应指南</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="tier in budgetTiers" :key="tier.range">
                <td><strong>{{ tier.range }}</strong></td>
                <td>{{ tier.fit }}</td>
                <td>{{ tier.check }}</td>
                <td><a :href="tier.link" class="tz-inline-link">查看 →</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 按需求选择梯子 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-section-head">
          <h2>按需求选择梯子（12 个独立专题）</h2>
          <a class="tz-section-more" href="/guide/best/">全部选购专题 →</a>
        </div>
        <div class="tz-link-grid">
          <a v-for="item in needLinks" :key="item.href" :href="item.href" class="tz-mini-card">
            <div class="tz-mini-title">{{ item.title }}</div>
            <div class="tz-mini-desc">{{ item.desc }}</div>
          </a>
        </div>
      </div>
    </section>

    <!-- 品牌评测与 2026 / 2027 年度专题 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-split-3">
          <div class="tz-panel">
            <span class="tz-tag">品牌资料库</span>
            <h3>品牌评测与核验档案</h3>
            <p>统一字段记录参考价格、线路、节点地区、客户端兼容、优点、限制与风险提醒。缺少依据一律标记「待核实」。</p>
            <a href="/reviews/" class="tz-inline-link">进入品牌资料库 →</a>
          </div>
          <div class="tz-panel">
            <span class="tz-tag tz-tag-muted">年度复盘</span>
            <h3>2026 年度梯子总结</h3>
            <p>回顾 2026 年常见套餐定价区间、主流客户端迁移（Mihomo / sing-box）、线路概念变化与常见避坑要点。</p>
            <a href="/annual/2026/" class="tz-inline-link">阅读 2026 总结 →</a>
          </div>
          <div class="tz-panel">
            <span class="tz-tag tz-tag-accent">趋势前瞻（预测）</span>
            <h3>2027 梯子选购指南</h3>
            <p>基于当前技术生态对 2027 年选购重心、客户端选择与 AI 网络需求给出前瞻判断（明确标注为预测）。</p>
            <a href="/annual/2027/" class="tz-inline-link">阅读 2027 指南 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 客户端中心 + AI 工具中心 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-split-2">
          <div>
            <div class="tz-section-head">
              <h2>客户端中心</h2>
              <a class="tz-section-more" href="/clients/">全部 10 项 →</a>
            </div>
            <p class="tz-muted-p">区分图形客户端与底层代理内核，仅提供官方项目主页与官方商店/Releases 入口。</p>
            <div class="tz-chip-list">
              <a v-for="c in clients" :key="c.slug" href="/clients/" class="tz-chip">
                <span class="tz-chip-dot" :style="{ backgroundColor: c.color }" />
                {{ c.name }}
                <small>{{ c.kind === '代理内核' ? '内核' : '客户端' }}</small>
              </a>
            </div>
          </div>
          <div>
            <div class="tz-section-head">
              <h2>AI 工具中心</h2>
              <a class="tz-section-more" href="/ai/">全部 8 项 →</a>
            </div>
            <p class="tz-muted-p">整理常用 AI 平台的官方入口、地区限制说明与网络排查要点（不承诺全解锁）。</p>
            <div class="tz-chip-list">
              <a v-for="t in aiTools" :key="t.slug" href="/ai/" class="tz-chip">
                <span class="tz-chip-dot" :style="{ backgroundColor: t.color }" />
                {{ t.name }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 梯子技术百科 + 使用教程与问题排查 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-split-2">
          <div class="tz-panel">
            <div class="tz-section-head" style="margin-bottom: 10px;">
              <h2 style="font-size: 1.25rem;">梯子技术百科</h2>
              <a class="tz-section-more" href="/network/">进入百科 →</a>
            </div>
            <ul class="tz-clean-list">
              <li><a href="/network/proxy-vs-vpn.html">代理、VPN 与梯子的区别是什么？</a></li>
              <li><a href="/network/nodes-and-protocols.html">节点、订阅链接与常见代理协议基础</a></li>
              <li><a href="/network/iepl-vs-iplc.html">IEPL 与 IPLC 专线的区别与常见误区</a></li>
              <li><a href="/network/bgp-vs-transit.html">BGP 多线与中转线路的区别是什么？</a></li>
              <li><a href="/network/quality-metrics.html">延迟、丢包、抖动与带宽怎么看？</a></li>
              <li><a href="/network/dns-and-ip.html">DNS 解析与 IP 地址的基础知识</a></li>
            </ul>
          </div>
          <div class="tz-panel">
            <div class="tz-section-head" style="margin-bottom: 10px;">
              <h2 style="font-size: 1.25rem;">使用教程与故障排查</h2>
              <a class="tz-section-more" href="/tutorials/">查看全部 →</a>
            </div>
            <ul class="tz-clean-list">
              <li><a href="/tutorials/subscription-import.html">梯子订阅导入教程：通用步骤与检查项</a></li>
              <li><a href="/tutorials/system-proxy-vs-tun.html">系统代理与 TUN 模式的区别与适用场景</a></li>
              <li><a href="/tutorials/multi-device-setup.html">不同设备（Win/Mac/iOS/Android）使用要点</a></li>
              <li><a href="/troubleshooting/connection-failed.html">梯子连接失败排查：按症状定位原因</a></li>
              <li><a href="/troubleshooting/dns-issues.html">梯子 DNS 问题排查与分流冲突处理</a></li>
              <li><a href="/tools/">实用工具：单价计算器、流量估算、周期对比</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 最新修订 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-section-head">
          <h2>最新修订记录</h2>
          <a class="tz-section-more" href="/about/methodology.html">了解核验周期 →</a>
        </div>
        <div class="tz-rev-list">
          <div v-for="r in revisions" :key="r.area + r.date" class="tz-rev-item">
            <time class="tz-rev-date">{{ r.date }}</time>
            <span class="tz-tag tz-tag-muted">{{ r.area }}</span>
            <a :href="r.link" class="tz-rev-text">{{ r.summary }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-section-head">
          <h2>常见问题（FAQ）</h2>
          <a class="tz-section-more" href="/faq/">查看完整 FAQ →</a>
        </div>
        <WikiFaq :items="homeFaq" :open-first="true" />
      </div>
    </section>

    <!-- 资料库目录 -->
    <section class="tz-section">
      <div class="tz-container">
        <div class="tz-section-head">
          <h2>资料库目录总览</h2>
        </div>
        <div class="tz-dir-grid">
          <div>
            <h4>选梯子</h4>
            <a href="/ranking/">梯子推荐排行榜</a>
            <a href="/guide/best/">好用梯子推荐</a>
            <a href="/guide/stability/">稳定梯子推荐</a>
            <a href="/guide/budget/">便宜梯子推荐</a>
            <a href="/guide/value/">性价比梯子</a>
            <a href="/reviews/">品牌资料库</a>
          </div>
          <div>
            <h4>年度与工具</h4>
            <a href="/annual/2026/">2026 年度总结</a>
            <a href="/annual/2027/">2027 选购前瞻</a>
            <a href="/clients/">客户端中心</a>
            <a href="/ai/">AI 工具中心</a>
            <a href="/tools/">实用计算工具</a>
          </div>
          <div>
            <h4>百科与教程</h4>
            <a href="/network/">梯子技术百科</a>
            <a href="/tutorials/">使用教程</a>
            <a href="/troubleshooting/">故障排查</a>
            <a href="/faq/">常见问题</a>
          </div>
          <div>
            <h4>关于与透明度</h4>
            <a href="/about/">关于梯子GO</a>
            <a href="/about/methodology.html">测评方法</a>
            <a href="/about/disclosure.html">推广披露</a>
            <a href="/sitemap.xml">Sitemap</a>
            <a href="/rss.xml">RSS 订阅</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tz-hero {
  padding: 46px 0 36px;
  border-bottom: 1px solid var(--tz-border);
  background:
    radial-gradient(ellipse 68% 45% at 15% 0%, rgba(181, 165, 140, 0.14), transparent 70%),
    var(--tz-bg);
  animation: tzFadeIn 0.4s ease-out;
}
.tz-hero-kicker {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.tz-hero h1 {
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  line-height: 1.24;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--tz-ink);
  margin: 0 0 12px;
  max-width: 920px;
}
.tz-hero-sub {
  font-size: 1.04rem;
  line-height: 1.72;
  color: var(--tz-ink-muted);
  margin: 0 0 18px;
  max-width: 820px;
}
.tz-quick-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 22px;
}
.tz-quick-strip a {
  padding: 5px 13px;
  border-radius: 6px;
  border: 1px solid var(--tz-border);
  background: var(--tz-bg-soft);
  color: var(--tz-ink-body);
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
}
.tz-quick-strip a:hover {
  background: var(--tz-bg-elev);
  border-color: var(--tz-champagne);
  color: var(--tz-primary-deep);
  transform: translateY(-1px);
}
.tz-conclusion-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(260px, 1fr);
  gap: 18px;
}
@media (max-width: 860px) {
  .tz-conclusion-grid {
    grid-template-columns: 1fr;
  }
}
.tz-spotlight-card,
.tz-conclusion-side {
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: var(--tz-radius-md);
  padding: 24px;
  box-shadow: var(--tz-shadow-sm);
}
.tz-spotlight-card {
  border-top: 3px solid var(--tz-champagne);
}
.tz-spotlight-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
}
.tz-spotlight-logo {
  width: 52px;
  height: 52px;
  border-radius: 10px;
  border: 1px solid var(--tz-border);
  background: #FFFFFF;
  object-fit: cover;
  flex-shrink: 0;
}
.tz-spotlight-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 4px;
}
.tz-spotlight-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--tz-ink);
}
.tz-spotlight-title span {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--tz-ink-muted);
  margin-left: 6px;
}
.tz-spotlight-desc {
  margin: 0 0 14px;
  line-height: 1.7;
  font-size: 0.93rem;
  color: var(--tz-ink-body);
}
.tz-spotlight-prices {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}
.tz-price-pill {
  background: var(--tz-bg-soft);
  border: 1px solid var(--tz-border);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tz-price-pill:first-child {
  background: var(--tz-champagne-soft);
  border-color: var(--tz-silver);
}
.tz-pill-label {
  font-size: 0.74rem;
  color: var(--tz-ink-muted);
  font-weight: 600;
}
.tz-price-pill strong {
  font-size: 1.02rem;
  color: var(--tz-ink);
}
.tz-price-pill small {
  font-size: 0.75rem;
  color: var(--tz-primary);
}
.tz-conclusion-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--tz-primary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 8px;
}
.tz-conclusion-main p {
  margin: 0 0 16px;
  line-height: 1.75;
  font-size: 0.96rem;
}
.tz-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.tz-stat-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 12px;
}
.tz-stat-row > div {
  background: var(--tz-bg-soft);
  border-radius: 6px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
}
.tz-stat-row strong {
  font-size: 1.35rem;
  color: var(--tz-primary);
  line-height: 1.2;
}
.tz-stat-row span {
  font-size: 0.8rem;
  color: var(--tz-ink-muted);
}
.tz-side-note {
  margin: 0;
  font-size: 0.84rem;
  color: var(--tz-ink-muted);
  line-height: 1.6;
}
.tz-side-note a {
  color: var(--tz-primary);
  text-decoration: none;
  font-weight: 600;
}

.tz-four-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}
.tz-four-item {
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-top: 2px solid var(--tz-champagne);
  border-radius: var(--tz-radius-md);
  padding: 20px;
  box-shadow: var(--tz-shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.tz-four-item:hover {
  transform: translateY(-2px);
  box-shadow: var(--tz-shadow-md);
}
.tz-four-num {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--tz-primary);
  margin-bottom: 8px;
}
.tz-four-item h3 {
  margin: 0 0 6px;
  font-size: 1.05rem;
  color: var(--tz-ink);
}
.tz-four-item p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--tz-ink-muted);
  line-height: 1.6;
}

.tz-link-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 12px;
}
.tz-mini-card {
  display: block;
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: 10px;
  padding: 15px 17px;
  text-decoration: none;
  box-shadow: var(--tz-shadow-sm);
  transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}
.tz-mini-card:hover {
  transform: translateY(-2px);
  border-color: var(--tz-champagne);
  box-shadow: var(--tz-shadow-md);
}
.tz-mini-title {
  font-weight: 700;
  font-size: 0.96rem;
  color: var(--tz-ink);
  margin-bottom: 4px;
}
.tz-mini-desc {
  font-size: 0.83rem;
  color: var(--tz-ink-muted);
}

.tz-split-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}
.tz-split-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}
.tz-panel {
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: var(--tz-radius-md);
  padding: 22px;
  box-shadow: var(--tz-shadow-sm);
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
}
.tz-panel:hover {
  border-color: var(--tz-silver);
  box-shadow: var(--tz-shadow-md);
}
.tz-panel h3 {
  margin: 10px 0 8px;
  font-size: 1.15rem;
  color: var(--tz-ink);
}
.tz-panel p {
  margin: 0 0 12px;
  font-size: 0.92rem;
  color: var(--tz-ink-muted);
  line-height: 1.65;
}
.tz-inline-link {
  color: var(--tz-primary);
  font-weight: 600;
  text-decoration: none;
  font-size: 0.92rem;
}
.tz-inline-link:hover {
  text-decoration: underline;
}
.tz-muted-p {
  margin: 0 0 12px;
  font-size: 0.9rem;
  color: var(--tz-ink-muted);
}
.tz-chip-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tz-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: 6px;
  font-size: 0.88rem;
  color: var(--tz-ink);
  text-decoration: none;
}
.tz-chip:hover {
  border-color: var(--tz-primary);
}
.tz-chip small {
  font-size: 0.74rem;
  color: var(--tz-ink-muted);
}
.tz-chip-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}

.tz-clean-list {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 8px;
  font-size: 0.93rem;
}
.tz-clean-list a {
  color: var(--tz-ink);
  text-decoration: none;
}
.tz-clean-list a:hover {
  color: var(--tz-primary);
  text-decoration: underline;
}

.tz-rev-list {
  background: var(--tz-bg-elev);
  border: 1px solid var(--tz-border);
  border-radius: var(--tz-radius-md);
  overflow: hidden;
}
.tz-rev-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--tz-border);
  font-size: 0.92rem;
}
.tz-rev-item:last-child {
  border-bottom: none;
}
.tz-rev-date {
  font-family: var(--vp-font-family-mono);
  font-size: 0.83rem;
  color: var(--tz-ink-muted);
}
.tz-rev-text {
  color: var(--tz-ink);
  text-decoration: none;
  flex: 1;
  min-width: 220px;
}
.tz-rev-text:hover {
  color: var(--tz-primary);
}

.tz-dir-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 18px;
}
.tz-dir-grid > div {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.tz-dir-grid h4 {
  margin: 0 0 4px;
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--tz-ink);
}
.tz-dir-grid a {
  font-size: 0.89rem;
  color: var(--tz-ink-muted);
  text-decoration: none;
}
.tz-dir-grid a:hover {
  color: var(--tz-primary);
  text-decoration: underline;
}
</style>
