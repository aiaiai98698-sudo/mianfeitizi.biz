---
title: 更新日志
description: 记录免费梯子（FREE TIZI / mianfeitizi.biz）的版本迭代、数据库更新与结构变更。
---

# 更新日志

## V1.0 — 方案 4：八项原创交互工具与数据可视化集成（2026-12-02）

- 完成 8 项交互工具组件开发并全部直连 `data/` JSON 数据底座：智能筛选器、流量计算器、成本计算器、风险检查表、试用期限计算器、客户端兼容性查询、历史状态追踪、免费与付费替代比较器。
- 创建 `/tools/` 一站式工具中心，并将各工具嵌入对应专题首页。

## V1.0 — 方案 3：深度内容矩阵与光速云商业转化（2026-12-02）

- 新增 33 个二级与三级专题页面，覆盖 `/free/*`、`/vpn/*`、`/trials/*`、`/compare/*`、`/brands/guangsuyun/*` 与 `/alternatives/*`。

## V1.0 — 方案 2：项目资料审计、免费服务数据库与隐私风险库（2026-12-02）

- 完成 `audit/` 目录下六份审计报告：`INITIAL_INVENTORY.md`、`FREE_SERVICE_AUDIT.md`、`BRAND_DATA_AUDIT.md`、`PRICE_DATA_AUDIT.md`、`EVIDENCE_AUDIT.md`、`MISSING_DATA.md`。
- 建立 `data/free-services/`（`services.json`、`service-status.json`、`history.json`）与 `data/free-trials/`（`trials.json`、`expiration.json`）。
- 建立 `data/privacy/`（`policies.json`、`risk-records.json`）、`data/clients/clients.json` 与 `data/affiliate/links.json`（完整保留 33 家品牌核实链接与大小写）。
- 将服务库与风险记录 JSON 数据直连至 `/services/` 与 `/safety/` 页面。

## V1.0 — 方案 1：基础框架、Site DNA、原创首页与导航（2026-12-02）

- 完成 VitePress + Vue 3 + TypeScript 项目基础工程搭建。
- 建立多站点内容边界文档（`MULTI_SITE_CONTENT_BOUNDARIES.md`、`KEYWORD_OWNERSHIP.csv`、`CROSS_SITE_LINK_POLICY.md`）。
- 落地 Free Access Editorial + Smart Utility Dashboard 视觉系统与原创首页、9 大一级栏目专题首页及辅助合规页面。
