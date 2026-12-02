# 部署与站长配置指南（Apache / Pagefind / GSC / Bing / Algolia）

## 1. 静态构建与 Pagefind 索引命令

在本地终端运行以下命令，生成静态站点（`docs/.vitepress/dist/`）并建立 Pagefind 全文搜索索引：

```powershell
cd "c:\Users\Pro User\Desktop\mianfeitizi.biz"
npm install
npm run build:all
```

> `docs/public/.htaccess`、`docs/public/robots.txt` 与 `docs/public/rss.xml` 会在构建时自动输出至 `docs/.vitepress/dist/` 根目录。

## 2. Apache 服务器部署要点

- 将 `docs/.vitepress/dist/` 下的全部文件上传至站点根目录。
- 确认 Apache 已启用 `mod_rewrite`、`mod_headers`、`mod_expires`、`mod_deflate`（若支持 Brotli 可启用 `mod_brotli`）。
- 配置 SSL 证书后，`.htaccess` 会自动将 HTTP 与 `www.mianfeitizi.biz` 301 重定向至 `https://mianfeitizi.biz`。

## 3. Google Search Console（GSC）与 Bing Webmaster Tools

- **GSC**：添加资源 `https://mianfeitizi.biz/`（推荐 DNS TXT 验证），提交 `https://mianfeitizi.biz/sitemap.xml`。
- **Bing Webmaster Tools**：可导入 GSC 或通过 DNS/XML 验证，提交 `https://mianfeitizi.biz/sitemap.xml`。
- **IndexNow（可选）**：需先在 Bing Webmaster Tools 生成真实 API Key，再将 `<key>.txt` 放置于 `docs/public/`，禁止使用伪造 Key。

## 4. Algolia DocSearch（可选，未伪造授权）

- 当前站点默认内置 VitePress Local Search + Pagefind 静态索引。
- 若后续获得 Algolia DocSearch 官方审核通过并取得真实 `appId`、`apiKey`、`indexName`，再在 `docs/.vitepress/config.mts` 中替换配置。
