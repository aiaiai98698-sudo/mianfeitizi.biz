# 免费服务资料审计报告（FREE_SERVICE_AUDIT）

- **审计日期**：2026-12-02
- **核心原则**：不虚构免费服务、免费额度、试用期限或服务状态；开源软件不等于免费网络服务；不将付费低价套餐包装为免费产品。

## 1. 当前可核实免费资源类型

1. **开源软件（Local Proxy Clients）**：
   - 来源：`第三方代理客户端.txt`
   - 包含：Clash Verge Rev、v2rayN、v2rayNG、FlClash、Hiddify、Karing、Clash Mi、sing-box、v2rayA、OpenClash、PassWall2、Nikki、HomeProxy 等。
   - **关键边界**：上述工具本身免费开源，但**不包含任何免费节点或流量**，在 `services.json` 中严格标记 `freeType: "开源软件"`、`quota: 0`。
2. **官方免费服务 / 限时试用 / 广告支持型网络服务**：
   - 当前输入文件中**未包含**独立免费VPN或免费网络服务的实时一手核实档案。
   - 为避免虚构额度与状态，方案 2 在 `data/free-services/services.json` 与 `data/free-trials/trials.json` 中仅建立**标准化字段结构与典型模型样本/待核实条目**，凡未在本次会话实时抓取官网确认的额度、试用天数与隐私政策链接，均严格标注 `verificationStatus: "Unverified"` 或 `"Not Tested"` 及 `待核实`。

## 2. 付费品牌隔离检查

- 《推广机场品牌清单》中的 **33 家品牌**（含第一主推**光速云**）均属于**付费网络加速服务**，不纳入“免费梯子/免费服务”推荐清单，仅在 `/alternatives/` 与 `/compare/` 作为低价付费替代参考。
