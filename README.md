<div align="center">

<img src="docs/public/avatar.jpg" alt="免费梯子 FREE TIZI" width="96" height="96" style="border-radius: 50%;" />

# 免费梯子 FREE TIZI (`mianfeitizi.biz`)

**免费开始，理性选择** · 免费梯子资源指南与网络服务消费决策平台

[![VitePress](https://img.shields.io/badge/VitePress-1.6.4-646CFF?style=flat-square&logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind_1.6-0EA5E9?style=flat-square)](https://pagefind.app/)
[![SEO Audit](https://img.shields.io/badge/Prelaunch_SEO-PASS-10B981?style=flat-square)](#-seo--geo-基础设施)

[在线主站](https://mianfeitizi.biz/) · [免费服务数据库](https://mianfeitizi.biz/services/) · [交互工具中心](https://mianfeitizi.biz/tools/) · [网站地图](https://mianfeitizi.biz/sitemap/)

</div>

---

## ✨ 项目定位

`mianfeitizi.biz`（**免费梯子 FREE TIZI**）是一个围绕 **“免费开始，理性选择”** 构建的静态知识库与消费决策平台：

1. **先帮用户零成本起步**：提供官方免费基础层、开源客户端（Clash Verge Rev / v2rayN / v2rayNG / Shadowrocket 等）、免绑卡试用规则、流量配额拆解与隐私安全审计。
2. **用数据算清真实成本**：通过 8 个交互式工具连接结构化 JSON 数据底座，帮助用户识别“免费失效信号”（晚高峰拥堵、2–10GB 配额见底、IP 污染触发风控、隐形自动续费陷阱）。
3. **透明区分付费替代边界**：当免费方案无法满足高频学习、AI 办公或跨设备需求时，提供严格区分付费与免费属性的核实替代方案参考，杜绝将商业付费套餐误导包装为“永久免费”。

---

## 🧭 站点结构与内容矩阵

全站共包含 **51 个 Markdown 页面**（构建输出 50 个规范页面 + 1 个独立 `/404`），其中 **42 个核心内容页全部完成万字级（`>= 10,000` 有效汉字）深度建设**：

| 层级 | 数量 | 覆盖范围 | 验收状态 |
|---|---:|---|---|
| **一级支柱页 (Pillar)** | 9 | `/free/` `/vpn/` `/services/` `/trials/` `/devices/` `/clients/` `/safety/` `/compare/` `/alternatives/` | **9/9 PASS** |
| **二级专题页 (Topic Hub)** | 13 | `/free/*`（7 页）、`/vpn/*`（3 页）、`/trials/expiration`、`/compare/free-vs-paid`、`/alternatives/guangsuyun` | **13/13 PASS** |
| **三级长尾与品牌页** | 20 | 光速云品牌与套餐核实（7 页）、对比矩阵（4 页）、试用规则（3 页）、VPN 专题（5 页）、低成本指南（1 页） | **20/20 PASS** |
| **首页、工具与合规页** | 9 | `/` `/tools/` `/sitemap/` `/about/` `/methodology/` `/sources/` `/disclaimer/` `/changelog/` `/404` | **结构完整** |

---

## 🛠️ 交互式决策工具（8 大组件）

所有工具均位于 [docs/.vitepress/theme/components/tools/](docs/.vitepress/theme/components/tools/)，直接读取 [data/](data/) 目录下的结构化 JSON，支持按需异步懒加载：

- `ServiceFilterTool` — 免费服务多维智能筛选器
- `ServiceHistoryTool` — 服务历史核实状态与变更追踪
- `TrafficCalculatorTool` — 规则分流后月度有效流量计算器
- `CostCalculatorTool` — 免费时间成本 vs 付费单位 GB 成本对比计算器
- `RiskChecklistTool` — 免费应用权限与隐私风险自查清单
- `TrialTimelineTool` — 免费试用到期、24 小时预扣款与退订时间轴
- `ClientCompatTool` — 六大操作系统（Windows / macOS / Android / iOS / Linux / OpenWrt）客户端兼容查询
- `FreeVsPaidTool` — 免费与付费八维条件决策矩阵

---

## 🚀 SEO / GEO / AEO 技术底座

- **规范化与可抓取性**：全站 SSR 静态直出；`cleanUrls: true`；50 个规范页全量自动生成自指 HTTPS `canonical`；`sitemap.xml` 自动排除 `404`；`robots.txt` 放行全站并声明 `Sitemap`。
- **结构化 Schema (JSON-LD)**：构建阶段自动注入 `WebSite`（51 页）、`BreadcrumbList`（49 页）、`Article`（42 内容页）及从正文提取的 `FAQPage`（35 页、共 574 条真实可见问答）。
- **GEO/AEO 友好布局**：42/42 内容页全部配备首屏 `Answer-First` 核心结论块、静态 Markdown `<table>` 对照表、明确实体命名与核实信息来源标注。
- **站内精准检索**：集成 Pagefind `1.6.0`，通过 `data-pagefind-body` 与 `data-pagefind-ignore` 精准索引 49 个正文页面（77,115 词）。

---

## 📦 本地开发与验收命令

### 环境要求
- Node.js `>= 18`
- npm

### 安装与开发

```bash
# 安装依赖
npm install

# 启动本地开发预览 (http://localhost:5173)
npm run docs:dev
```

### 全站构建、索引与自动验收

```bash
# 一键执行：静态构建 + Pagefind 索引 + 基础合规校验
npm run build:all

# 单独执行上线前 SEO/GEO 全站基础设施检测（输出 reports/ 机读报告）
node scripts/audit-prelaunch-seo.mjs

# 单独执行一级 / 二级 / 三级万字正文审计
node scripts/audit-pillar-content.mjs
node scripts/audit-secondary-content.mjs
node scripts/audit-tertiary-content.mjs
```

---

## 📂 目录结构概览

```text
mianfeitizi.biz/
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts              # 站点配置、Canonical、OG/Twitter、JSON-LD、Pagefind 注入
│   │   └── theme/                  # 主题样式、异步懒加载工具组件
│   ├── public/
│   │   ├── .htaccess               # Apache 301(HTTPS/裸域)、安全头、缓存与 Gzip/Brotli
│   │   ├── robots.txt              # 抓取规则与 Sitemap 声明
│   │   └── avatar.jpg              # 站点图标与分享图
│   ├── free/ vpn/ services/ trials/ devices/ clients/ safety/ compare/ alternatives/ brands/
├── data/                           # 免费服务库、试用规则、客户端、隐私评级与 GEO 语料 JSON
├── scripts/                        # verify-site.mjs / audit-prelaunch-seo.mjs / 各级字数审计脚本
├── audit/                          # 阶段性数据、SEO 与预防性风控审计报告
├── reports/                        # 上线前 V5.0 检测产物与机读 CSV/JSON 报告
├── seo/                            # 关键词矩阵、实体知识图谱与内链规划
└── package.json
```

---

## 🌐 部署说明

项目构建产物输出至 `docs/.vitepress/dist/`，可直接部署至支持 `.htaccess` 的 Apache 静态主机或兼容静态托管平台（CDN/边缘节点需配合验证 `301`、`robots.txt`、`sitemap.xml` 与真实 `404` 响应）。上线后站长平台验证步骤见 [reports/search-platform-setup.md](reports/search-platform-setup.md)。

---

## ⚖️ 内容合规与披露说明

- 本站仅做信息整理、技术科普与客观决策对比，**不承诺任何搜索引擎收录、排名或第三方服务绝对稳定性/隐私/退款保证**。
- 站内涉及商业替代服务的页面均明确标示其付费属性（非免费梯子），推广外链严格携带 `rel="nofollow sponsored noopener"` 及明确佣金披露。
