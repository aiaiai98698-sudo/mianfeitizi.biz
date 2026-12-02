# 关键词内耗检测报告（KEYWORD_CANNIBALIZATION_REPORT）

- **检测日期**：2026-12-02
- **检测范围**：全站核心词、场景词、问题词、商业词及多站点矩阵边界

## 1. 站内唯一主承载页检查

- **唯一映射原则**：`KEYWORD_URL_MAP.csv` 中每个核心关键词仅对应一个唯一 `primary_url`，未发现两个页面同时争夺同一主关键词的情况。
- **易混淆页面隔离**：
  - `/compare/`（总览框架） vs `/compare/free-vs-paid`（具体八维对比）
  - `/alternatives/guangsuyun`（替代转化入口） vs `/brands/guangsuyun/`（品牌档案与7档套餐）
  - `/free/data-limits`（流量限速原理） vs `/compare/free-quota-vs-paid-plan`（单位 GB 成本对比）

## 2. 跨站边界隔离检查

- 已依据 `MULTI_SITE_CONTENT_BOUNDARIES.md` 隔离 `freevpn.help`（故障帮助）、`freevpn.my`（VPN专题）、`mianfeijichang.my`（公益机场）、`tizituijian.biz`（33家付费榜单），无关键词越界竞争。
