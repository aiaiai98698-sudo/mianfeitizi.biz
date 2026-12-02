<script setup lang="ts">
import { computed, ref } from 'vue'
import ServiceStatusBadge from './ServiceStatusBadge.vue'
import FreeQuotaBar from './FreeQuotaBar.vue'

const searchQuery = ref('')

function triggerSiteSearch(preset?: string) {
  if (preset) searchQuery.value = preset
  const btn = document.querySelector<HTMLButtonElement>('.VPNavBarSearch .DocSearch-Button, .VPNavBarSearch button')
  if (btn) {
    btn.click()
    if (searchQuery.value) {
      setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>('.VPLocalSearchBox input, .DocSearch-Input')
        if (input) {
          input.value = searchQuery.value
          input.dispatchEvent(new Event('input', { bubbles: true }))
        }
      }, 80)
    }
  }
}

// Section 10: Interactive Traffic Calculator
const videoHoursPerDay = ref(1.5)
const webAndAiHoursPerDay = ref(2)
const cloudSyncGbPerMonth = ref(5)

const estimatedMonthlyGb = computed(() => {
  // 1080p/720p mixed streaming ~ 1.2GB/h, web+AI ~ 0.12GB/h
  const daily = videoHoursPerDay.value * 1.2 + webAndAiHoursPerDay.value * 0.12
  return Math.round(daily * 30 + cloudSyncGbPerMonth.value)
})

const recommendationTip = computed(() => {
  const gb = estimatedMonthlyGb.value
  if (gb <= 10) {
    return '月需求约 10GB 以内：官方永久免费额度型服务通常可覆盖轻度查阅，但需留意高峰期限速。'
  }
  if (gb <= 69) {
    return '月需求在 11–69GB：免费额度普遍容易提前耗尽；若追求稳定，可对比光速云轻量版（¥99/年，69GB/月）。'
  }
  if (gb <= 168) {
    return '月需求在 70–168GB：免费方案基本无法满足；可对比光速云极速版（¥25/月，168GB/月）或其他月付方案。'
  }
  return '月需求超过 168GB：属于高频大流量使用场景，建议直接评估大流量付费套餐并核对单价与线路稳定性。'
})

const freeTypes = [
  {
    title: '官方永久免费额度型',
    status: 'Limited' as const,
    summary: '正规服务商提供的免费层级，通常限定每月 2GB–10GB 流量、固定地区节点及单设备连接。',
    link: '/services/',
  },
  {
    title: '限时免费试用型',
    status: 'Trial' as const,
    summary: '提供 3–7 天或定量体验，部分需绑定付款方式并开启自动续费，必须核查取消路径。',
    link: '/trials/',
  },
  {
    title: '广告支持型免费服务',
    status: 'Limited' as const,
    summary: '通过应用内广告变现补贴带宽，往往伴随较严格的隐私条款审查与连接时长限制。',
    link: '/safety/',
  },
]

const gsyPlans = [
  { name: '轻量版', cycle: '年付', price: '¥99', quota: '69GB/月' },
  { name: '极速版', cycle: '月付', price: '¥25', quota: '168GB/月' },
  { name: '流光版', cycle: '月付', price: '¥34', quota: '268GB/月' },
  { name: '量子版', cycle: '月付', price: '¥68', quota: '568GB/月' },
  { name: '无界版', cycle: '月付', price: '¥138', quota: '900GB/月' },
  { name: '定制版', cycle: '月付', price: '¥680', quota: '500GB/月' },
  { name: '147永久套餐', cycle: '一次性付费', price: '¥147', quota: '247GB总量' },
]

const faqs = [
  {
    q: '免费梯子和免费VPN有什么区别？',
    a: '“免费梯子”是中文语境下的泛称，涵盖代理节点、免费VPN软件与限时试用服务；“免费VPN”通常指提供系统级隧道加密的独立应用。两者在协议、设备兼容性和隐私条款上差异明显，不可混为一谈。',
  },
  {
    q: '开源代理客户端（如 Clash Verge Rev、v2rayN）是免费梯子吗？',
    a: '不是。开源客户端只是免费的本地网络工具软件，本身不包含任何服务器节点或免费网络服务，必须配合合法服务商的配置或自建节点才能联网。',
  },
  {
    q: '光速云是免费梯子吗？',
    a: '不是。光速云是付费网络加速品牌（资料记载自2020年运营），本站将其定位为“免费服务无法满足需求时的低价付费替代方案”，最低轻量版为 ¥99/年（69GB/月），非免费产品。',
  },
  {
    q: '本站如何判定免费服务是否可用？',
    a: '我们采用 Available、Trial、Limited、Expired、Unverified、Not Tested 六种状态标签，并结合 A/B/C/D/U 资料评级；不会因为单次网络波动就草率判定服务停运。',
  },
]
</script>

<template>
  <div class="ft-dashboard">
    <!-- 2. 免费梯子搜索入口 -->
    <section class="ft-section ft-search-band">
      <div class="ft-search-card ft-reveal">
        <div class="ft-search-copy">
          <span class="ft-eyebrow">02 · 免费梯子站内检索</span>
          <h2 class="ft-h2">按需求快速定位免费规则与决策指南</h2>
          <p class="ft-lead">支持检索免费服务类型、试用扣费规则、客户端兼容性、隐私评级与低价替代方案。</p>
        </div>
        <form class="ft-search-form" @submit.prevent="triggerSiteSearch()">
          <input
            v-model="searchQuery"
            type="search"
            class="ft-search-input"
            placeholder="输入关键词，例如：免费试用、流量限制、Clash、光速云..."
            aria-label="站内搜索关键词"
          />
          <button type="submit" class="ft-btn ft-btn-primary">搜索全站</button>
        </form>
        <div class="ft-quick-tags">
          <span>热门检索：</span>
          <button type="button" class="ft-tag-btn" @click="triggerSiteSearch('免费试用')">免费试用</button>
          <button type="button" class="ft-tag-btn" @click="triggerSiteSearch('流量限制')">流量限制</button>
          <button type="button" class="ft-tag-btn" @click="triggerSiteSearch('隐私')">隐私评级</button>
          <button type="button" class="ft-tag-btn" @click="triggerSiteSearch('光速云')">光速云</button>
        </div>
      </div>
    </section>

    <!-- 3. 免费服务推荐 -->
    <section class="ft-section">
      <div class="ft-section-header">
        <div>
          <span class="ft-eyebrow">03 · 免费服务分类评估</span>
          <h2 class="ft-h2">常见免费服务类型与边界说明</h2>
          <p class="ft-lead">我们拒绝将未经核实的公开订阅链接作为核心推荐，所有免费服务均按来源、额度与限制分类入库。</p>
        </div>
        <a href="/services/" class="ft-btn ft-btn-outline">进入免费服务库 →</a>
      </div>
      <div class="ft-grid-3">
        <article v-for="item in freeTypes" :key="item.title" class="ft-card">
          <div style="margin-bottom: 12px;">
            <ServiceStatusBadge :status="item.status" />
          </div>
          <h3 class="ft-card-title">{{ item.title }}</h3>
          <p class="ft-card-desc">{{ item.summary }}</p>
          <a :href="item.link" class="ft-card-link">查看评估标准 →</a>
        </article>
      </div>
    </section>

    <!-- 4. 免费试用 & 5. 免费额度与限制 -->
    <section class="ft-section ft-band-muted">
      <div class="ft-grid-2">
        <div class="ft-card">
          <span class="ft-eyebrow">04 · 免费试用条件审查</span>
          <h2 class="ft-h2" style="font-size: 24px;">试用≠永久免费：先看扣费与取消规则</h2>
          <p class="ft-lead">很多“0元试用”要求绑定信用卡或应用商店订阅。我们在试用专题中重点核查：开始条件、试用天数、试用流量上限、自动续费开关及到期扣费规则。</p>
          <ul class="ft-list">
            <li>明确区分「免绑卡体验」与「先绑卡后自动续费」</li>
            <li>记录 iOS / Android / 官网三种常见退订路径</li>
            <li>保留历史试用规则变更，避免过期信息误导</li>
          </ul>
          <a href="/trials/" class="ft-btn ft-btn-primary" style="margin-top: 12px;">查看免费试用专题</a>
        </div>

        <div class="ft-card">
          <span class="ft-eyebrow">05 · 免费额度与隐性限制</span>
          <h2 class="ft-h2" style="font-size: 24px;">看清流量周期、限速与设备上限</h2>
          <p class="ft-lead">免费服务通常通过四类限制控制成本，了解这些限制能避免在关键时刻断连：</p>
          <div style="display: flex; flex-direction: column; gap: 12px; margin: 18px 0;">
            <FreeQuotaBar label="月度重置型免费额度" quotaText="常见 2GB–10GB/月" :percent="30" tone="primary" />
            <FreeQuotaBar label="新用户一次性体验额度" quotaText="常见 1GB–5GB 用完即止" :percent="20" tone="warning" />
            <FreeQuotaBar label="单设备与高峰期带宽限制" quotaText="常见 1 台设备 · 限速" :percent="50" tone="accent" />
          </div>
          <a href="/free/" class="ft-btn ft-btn-outline">进入免费梯子专题 →</a>
        </div>
      </div>
    </section>

    <!-- 6. 手机与电脑 & 7. 免费VPN -->
    <section class="ft-section">
      <div class="ft-grid-2">
        <div class="ft-card">
          <span class="ft-eyebrow">06 · 手机与电脑端指南</span>
          <h2 class="ft-h2" style="font-size: 24px;">Windows / macOS / Android / iOS / OpenWrt</h2>
          <p class="ft-lead">不同设备对客户端和权限的要求完全不同。例如 iOS 端的 Shadowrocket、Stash 等第三方工具在美区 App Store 属于付费软件，而 Windows/Android 开源客户端本身免费但需配置合法服务。</p>
          <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px;">
            <a href="/devices/" class="ft-btn ft-btn-primary">手机与电脑选型</a>
            <a href="/clients/" class="ft-btn ft-btn-outline">客户端数据库</a>
          </div>
        </div>

        <div class="ft-card">
          <span class="ft-eyebrow">07 · 免费VPN专题研究</span>
          <h2 class="ft-h2" style="font-size: 24px;">免费VPN推荐边界与地区限制</h2>
          <p class="ft-lead">针对免费VPN用户，我们按 Android、iOS、Windows、macOS 分别梳理官方免费层级的适用范围、隐私政策透明度与高并发场景短板。</p>
          <ul class="ft-list">
            <li>区分系统级 VPN 应用与浏览器扩展代理</li>
            <li>核查无日志声明、权限索取与数据收集条款</li>
            <li>明确列出不适合使用免费VPN的高风险场景</li>
          </ul>
          <a href="/vpn/" class="ft-btn ft-btn-outline" style="margin-top: 12px;">进入免费VPN专题 →</a>
        </div>
      </div>
    </section>

    <!-- 8. 隐私风险 & 9. 免费与付费对比 -->
    <section class="ft-section ft-band-muted">
      <div class="ft-grid-2">
        <div class="ft-card">
          <span class="ft-eyebrow">08 · 隐私与安全研究</span>
          <h2 class="ft-h2" style="font-size: 24px;">A / B / C / D / U 五级资料质量评级</h2>
          <p class="ft-lead">评级代表官方公开资料的完整度与近期可核实程度，不代表绝对安全承诺。重点检查隐私政策、日志声明、自动续费与官方下载来源。</p>
          <div class="ft-rating-pills">
            <span class="ft-rate-pill"><strong>A</strong> 资料完整且近期核实</span>
            <span class="ft-rate-pill"><strong>B</strong> 资料基本完整</span>
            <span class="ft-rate-pill"><strong>C</strong> 重要资料缺失</span>
            <span class="ft-rate-pill"><strong>D</strong> 失效或存在风险信号</span>
            <span class="ft-rate-pill"><strong>U</strong> 尚未核实</span>
          </div>
          <a href="/safety/" class="ft-btn ft-btn-outline" style="margin-top: 16px;">查看安全与隐私专题 →</a>
        </div>

        <div class="ft-card">
          <span class="ft-eyebrow">09 · 免费与付费对比</span>
          <h2 class="ft-h2" style="font-size: 24px;">什么时候应该继续用免费，什么时候该换付费？</h2>
          <p class="ft-lead">我们用真实条件对比月度额度、流量周期、设备上限、隐私政策、续费规则与稳定性，绝不为了推广付费而虚构免费服务的缺点。</p>
          <div class="ft-compare-mini">
            <div><strong>适合免费：</strong>偶发查资料、月流量 &lt; 5GB、对延迟和流媒体无要求</div>
            <div><strong>建议付费：</strong>日常 AI 办公、多设备同步、稳定视频与固定月度预算</div>
          </div>
          <a href="/compare/" class="ft-btn ft-btn-primary" style="margin-top: 16px;">查看免费与付费对比</a>
        </div>
      </div>
    </section>

    <!-- 10. 流量计算器 -->
    <section class="ft-section">
      <div class="ft-calc-box">
        <div class="ft-calc-head">
          <span class="ft-eyebrow">10 · 免费流量需求估算器（实时计算）</span>
          <h2 class="ft-h2">测算你的月度真实流量，看免费额度够不够用</h2>
        </div>

        <div class="ft-calc-grid">
          <div class="ft-calc-controls">
            <label class="ft-slider-label">
              <span>每日视频 / 流媒体时长：<strong>{{ videoHoursPerDay }} 小时</strong></span>
              <input v-model.number="videoHoursPerDay" type="range" min="0" max="6" step="0.5" />
            </label>
            <label class="ft-slider-label">
              <span>每日网页 / AI 工具时长：<strong>{{ webAndAiHoursPerDay }} 小时</strong></span>
              <input v-model.number="webAndAiHoursPerDay" type="range" min="0" max="10" step="0.5" />
            </label>
            <label class="ft-slider-label">
              <span>每月云同步 / 下载备份：<strong>{{ cloudSyncGbPerMonth }} GB</strong></span>
              <input v-model.number="cloudSyncGbPerMonth" type="range" min="0" max="100" step="5" />
            </label>
          </div>

          <div class="ft-calc-result">
            <div class="ft-calc-number">
              <small>预估月度消耗</small>
              <strong>{{ estimatedMonthlyGb }} <span>GB / 月</span></strong>
            </div>
            <p class="ft-calc-tip">{{ recommendationTip }}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px;">
              <a href="/compare/" class="ft-btn ft-btn-outline">对照免费与付费档位</a>
              <a href="/alternatives/" class="ft-btn ft-btn-accent">查看低价替代方案</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 11. 低价替代方案 & 12. 光速云重点推荐 -->
    <section class="ft-section ft-band-muted">
      <div class="ft-section-header">
        <div>
          <span class="ft-eyebrow">11 & 12 · 低价付费替代与主推品牌</span>
          <h2 class="ft-h2">当免费方案无法满足需求：光速云（付费服务）</h2>
          <p class="ft-lead">明确说明：光速云是付费网络加速品牌，不是免费梯子。品牌资料记载其自 2020 年开始运营，采用 IEPL 与企业级内网专线架构，支持 VLESS 协议及自研/第三方订阅。</p>
        </div>
        <a href="/alternatives/" class="ft-btn ft-btn-outline">查看低价替代专题 →</a>
      </div>

      <div class="ft-disclosure" style="margin-bottom: 20px;">
        <strong>商业与推广披露：</strong>以下注册链接含推广代码（<code>keqgvT5Y</code>），含推广链接，通过链接注册可能为本站带来佣金。本站编辑评估与商业推广严格分开，不代表官方客服，亦不承诺退款、隐私、安全或绝对服务质量。
      </div>

      <div class="ft-card">
        <div class="ft-gsy-top">
          <div>
            <h3 class="ft-card-title" style="font-size: 20px;">光速云 · 七档套餐透明对照（资料核实版）</h3>
            <p class="ft-card-desc" style="margin-bottom: 0;">
              新人优惠码：<code>AMM</code>（具体折扣与适用套餐以官网实际活动为准） · 轻量版 ¥99/年为实际年付价格，147元套餐为一次性 247GB 总量（非每月重置）。
            </p>
          </div>
          <a
            href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="ft-btn ft-btn-primary"
          >
            前往光速云官网注册 ↗
          </a>
        </div>

        <div class="ft-table-wrap">
          <table class="ft-table">
            <thead>
              <tr>
                <th>套餐名称</th>
                <th>计费周期</th>
                <th>价格（CNY）</th>
                <th>流量说明</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="plan in gsyPlans" :key="plan.name">
                <td><strong>{{ plan.name }}</strong></td>
                <td>{{ plan.cycle }}</td>
                <td class="ft-mono">{{ plan.price }}</td>
                <td>{{ plan.quota }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 13. 最新教程 -->
    <section class="ft-section">
      <div class="ft-section-header">
        <div>
          <span class="ft-eyebrow">13 · 专题与基础教程入口</span>
          <h2 class="ft-h2">从认知边界到设备配置</h2>
        </div>
      </div>
      <div class="ft-grid-4">
        <a href="/free/" class="ft-card ft-link-card">
          <h3>免费梯子评估体系</h3>
          <p>看懂免费梯子的来源分类、限速逻辑与长期可用性。</p>
        </a>
        <a href="/vpn/" class="ft-card ft-link-card">
          <h3>免费VPN隐私与限制</h3>
          <p>Android、iOS、Windows 与 macOS 免费VPN边界解析。</p>
        </a>
        <a href="/clients/" class="ft-card ft-link-card">
          <h3>第三方代理客户端大全</h3>
          <p>整理 Clash Verge Rev、v2rayN、Shadowrocket、Hiddify 等。</p>
        </a>
        <a href="/safety/" class="ft-card ft-link-card">
          <h3>免费服务隐私风险检查</h3>
          <p>识别恶意假冒客户端、过度权限与自动续费陷阱。</p>
        </a>
      </div>
    </section>

    <!-- 14. 常见问题 -->
    <section class="ft-section ft-band-muted">
      <div class="ft-section-header">
        <div>
          <span class="ft-eyebrow">14 · 常见问题 FAQ</span>
          <h2 class="ft-h2">关于免费梯子与消费决策的核心疑问</h2>
        </div>
      </div>
      <div class="ft-grid-2">
        <article v-for="item in faqs" :key="item.q" class="ft-card">
          <h3 class="ft-card-title">{{ item.q }}</h3>
          <p class="ft-card-desc" style="margin-bottom: 0;">{{ item.a }}</p>
        </article>
      </div>
    </section>

    <!-- 15. 关于本站 -->
    <section class="ft-section">
      <div class="ft-card ft-about-box">
        <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
          <img
            src="/avatar.jpg"
            alt="免费梯子 FREE TIZI 头像"
            width="64"
            height="64"
            style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover; border: 2px solid var(--ft-border); flex-shrink: 0;"
          />
          <div>
            <span class="ft-eyebrow">15 · 关于免费梯子 FREE TIZI</span>
            <h2 class="ft-h2" style="font-size: 24px;">独立定位、资料来源与核实原则</h2>
          </div>
        </div>
        <div>
          <p class="ft-lead">
            本站（<code>https://mianfeitizi.biz</code>）定位为免费梯子资源指南与网络服务消费决策平台。我们坚持只记录可核实的官方资料、明确标注核实日期与限制条件、不虚构免费额度与测速成绩。
          </p>
        </div>
        <div class="ft-about-links">
          <a href="/about/" class="ft-btn ft-btn-outline">关于本站</a>
          <a href="/sources/" class="ft-btn ft-btn-outline">资料来源</a>
          <a href="/methodology/" class="ft-btn ft-btn-outline">测试方法</a>
          <a href="/changelog/" class="ft-btn ft-btn-outline">更新日志</a>
          <a href="/disclaimer/" class="ft-btn ft-btn-outline">免责声明</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ft-band-muted {
  background: var(--ft-surface-muted);
  border-top: 1px solid var(--ft-border);
  border-bottom: 1px solid var(--ft-border);
  max-width: 100%;
}

.ft-band-muted > * {
  max-width: 1152px;
  margin-left: auto;
  margin-right: auto;
}

.ft-search-card {
  background: var(--ft-surface);
  border: 1px solid var(--ft-border);
  border-radius: 20px;
  padding: 28px;
}

.ft-search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.ft-search-input {
  flex: 1 1 280px;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid var(--ft-border);
  background: var(--ft-bg);
  color: var(--ft-ink);
  font-size: 14px;
}

.ft-search-input:focus {
  outline: 2px solid var(--ft-secondary);
  border-color: transparent;
}

.ft-quick-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  font-size: 13px;
  color: var(--ft-ink-muted);
}

.ft-tag-btn {
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--ft-border);
  background: var(--ft-surface-muted);
  color: var(--ft-primary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ft-tag-btn:hover {
  border-color: var(--ft-secondary);
}

.ft-card-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--ft-primary);
  margin: 0 0 8px;
}

.ft-card-desc {
  font-size: 14px;
  line-height: 1.65;
  color: var(--ft-ink-muted);
  margin: 0 0 14px;
}

.ft-card-link {
  font-size: 13px;
  font-weight: 700;
  color: var(--ft-secondary);
  text-decoration: none;
}

.ft-list {
  margin: 14px 0 0;
  padding-left: 18px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--ft-ink-muted);
}

.ft-rating-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.ft-rate-pill {
  font-size: 12px;
  padding: 5px 10px;
  border-radius: 8px;
  background: var(--ft-surface-muted);
  border: 1px solid var(--ft-border);
  color: var(--ft-ink);
}

.ft-compare-mini {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 16px;
  padding: 14px;
  border-radius: 12px;
  background: var(--ft-surface-muted);
  font-size: 13px;
  line-height: 1.6;
}

.ft-calc-box {
  background: var(--ft-surface);
  border: 1px solid var(--ft-border);
  border-radius: 20px;
  padding: 28px;
}

.ft-calc-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  margin-top: 22px;
}

@media (min-width: 768px) {
  .ft-calc-grid {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
}

.ft-calc-controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ft-slider-label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  color: var(--ft-ink);
}

.ft-slider-label input[type='range'] {
  accent-color: var(--ft-primary);
  width: 100%;
}

.ft-calc-result {
  background: var(--ft-surface-muted);
  border: 1px solid var(--ft-border);
  border-radius: 16px;
  padding: 22px;
}

.ft-calc-number small {
  display: block;
  font-size: 12px;
  color: var(--ft-ink-muted);
  margin-bottom: 4px;
}

.ft-calc-number strong {
  font-size: 36px;
  font-weight: 900;
  color: var(--ft-primary);
  font-family: var(--vp-font-family-mono);
}

.ft-calc-number span {
  font-size: 15px;
  font-weight: 600;
}

.ft-calc-tip {
  font-size: 14px;
  line-height: 1.65;
  color: var(--ft-ink);
  margin: 10px 0 0;
}

.ft-gsy-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
}

.ft-table-wrap {
  overflow-x: auto;
}

.ft-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.ft-table th,
.ft-table td {
  text-align: left;
  padding: 10px 12px;
  border-bottom: 1px solid var(--ft-border);
}

.ft-table th {
  background: var(--ft-surface-muted);
  color: var(--ft-primary);
  font-weight: 700;
}

.ft-mono {
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
}

.ft-link-card {
  text-decoration: none;
  display: block;
}

.ft-link-card h3 {
  font-size: 16px;
  font-weight: 700;
  color: var(--ft-primary);
  margin: 0 0 8px;
}

.ft-link-card p {
  font-size: 13px;
  line-height: 1.6;
  color: var(--ft-ink-muted);
  margin: 0;
}

.ft-about-box {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ft-about-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
