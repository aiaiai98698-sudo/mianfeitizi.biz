# 搜索平台所有权验证与上线后人工操作清单（search-platform-setup）

- **正式域名**：`https://mianfeitizi.biz`
- **XML Sitemap 真实入口**：`https://mianfeitizi.biz/sitemap.xml`（共收录 50 个规范页，已排除 `404`）
- **Robots 真实入口**：`https://mianfeitizi.biz/robots.txt`
- **当前状态**：`local-pass`（本地技术底座已就绪；因尚未获取站长后台账号权限，以下平台均处于**待人工验证与提交**状态，未虚构任何 verification token）

---

## 1. 上线后 HTTP 与部署前置核查（提交任何搜索引擎前必做）

将 `docs/.vitepress/dist/` 上传或部署至正式 Apache / CDN 主机后，请在本地终端先跑一次线上真实响应头抽检（确保不是静态目录直出假象）：

```powershell
curl.exe -I https://mianfeitizi.biz/
curl.exe -I http://www.mianfeitizi.biz/
curl.exe -I https://mianfeitizi.biz/robots.txt
curl.exe -I https://mianfeitizi.biz/sitemap.xml
curl.exe -I https://mianfeitizi.biz/non-existent-check-404
```

预期核对标准：
- `http://www.mianfeitizi.biz/` 返回 `301` 重定向至 `https://mianfeitizi.biz/`；
- `/robots.txt` 返回 `200` 且包含 `Sitemap: https://mianfeitizi.biz/sitemap.xml`；
- `/sitemap.xml` 返回 `200` 且 `Content-Type` 为 XML（非回退首页 HTML）；
- `/non-existent-check-404` 返回真实 HTTP `404` 状态码（不返回 `200` Soft 404）。

---

## 2. Google Search Console (GSC)

- **官方入口**：https://search.google.com/search-console
- **操作步骤**：
  1. 选择「添加资源」→ 推荐选 **网域（Domain）** 填入 `mianfeitizi.biz`（或选网址前缀 `https://mianfeitizi.biz/`）。
  2. 若选网域验证：复制 GSC 提供的真实 `TXT` 记录，登录域名 DNS 控制台添加；若选 HTML 文件或 Meta 验证：将平台给出的真实文件放入 `docs/public/` 或填入 `docs/.vitepress/config.mts` 的 `head` 后重新构建部署。
  3. 验证通过后，进入左侧「站点地图（Sitemaps）」→ 提交 `sitemap.xml`（完整地址 `https://mianfeitizi.biz/sitemap.xml`）。
  4. 使用顶部「网址检查」抽检 `/`、`/free/`、`/services/`、`/brands/guangsuyun/` 的“测试实际网址”结果。

---

## 3. Bing Webmaster Tools

- **官方入口**：https://www.bing.com/webmasters
- **操作步骤**：
  1. 添加站点 `https://mianfeitizi.biz/`（若已完成 GSC 验证，可直接选择从 Google Search Console 一键导入）。
  2. 或使用 DNS CNAME / `BingSiteAuth.xml`（放入 `docs/public/`）完成所有权验证。
  3. 进入「Sitemaps」提交 `https://mianfeitizi.biz/sitemap.xml`。
  4. 如后续需要高时效增量推送，可再按 IndexNow 协议在 `docs/public/` 部署公开 key 文件（不提前强制接入）。

---

## 4. 百度搜索资源平台

- **官方入口**：https://ziyuan.baidu.com/
- **操作步骤**：
  1. 登录百度搜索资源平台 → 用户中心 → 站点管理 → 添加网站 `https://mianfeitizi.biz`。
  2. 按平台当前可用验证方式（文件验证将真实 `baidu_verify_*.html` 放入 `docs/public/`，或 HTML 标签将真实 `<meta name="baidu-site-verification" ...>` 写入 `docs/.vitepress/config.mts`）完成归属验证并重新构建部署。
  3. 在当前账号已开通权限的前提下，于「资源提交 → Sitemap」提交 `https://mianfeitizi.biz/sitemap.xml`。

---

## 5. 神马站长平台（及 UC / 夸克生态）

- **官方入口**：https://zhanzhang.sm.cn/（以平台当前实际可访问入口与账号能力为准）
- **操作步骤**：
  1. 登录后添加站点 `https://mianfeitizi.biz`，按平台当前真实提供的验证方式（文件或 `shenma-site-verification` Meta 标签）完成验证；**严禁自行编造占位验证码**。
  2. 验证后按平台实际开放的站点地图或适配能力提交 `https://mianfeitizi.biz/sitemap.xml`。
  3. UC / 夸克移动端抓取兼容依赖全站标准 HTML、Canonical、移动端视口与 `robots.txt` 放行，本地已完成全部基础兼容准备；实际收录与抓取状态以平台上线后反馈为准。
