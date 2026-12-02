# 缺失资料清单（MISSING_DATA）

- **审计日期**：2026-12-02
- 以下缺失项目均严格标记为**待核实**，不得在页面或 JSON 数据中凭空编造：

| 类别 | 缺失内容 | 影响范围 | 处理方式 |
|---|---|---|---|
| **免费服务一手数据** | 主流官方免费VPN/免费额度服务的最新官网额度、限速数值、隐私政策链接与近期实测状态 | `data/free-services/services.json`、`data/free-trials/trials.json` | 暂以结构化样本 + `Unverified` / `待核实` 占位，待后续逐一核实官网后转正 |
| **原始测速证据** | 《机场测速实测资料包》与《光速云测试图解锁图》原始图片与测试日志 | 品牌评测与测速图表 | 暂不展示独立实测排名，仅引用已有文字记录并注明来源边界 |
| **品牌缺失字段** | `15. Firefly`、`26. 云界线` 缺少注册链接；`31–33` 仅存历史链接；多数品牌缺少退款/试用规则 | `data/affiliate/links.json` | 缺失链接留空并标注 `待核实`，历史链接单独标 `historical` |
| **SEO 搜索量数据** | 关键词真实月搜索量（Search Volume）与关键词难度（KD） | 方案 5 `KEYWORD_MASTER.csv` | 统一标注 `待验证` |
| **第三方平台授权** | Algolia DocSearch AppId/ApiKey、GSC、Bing Webmaster Tools 验证码 | 方案 5 搜索与站长配置 | 仅保留本地 Search + Pagefind，不伪造 Algolia 连接 |
