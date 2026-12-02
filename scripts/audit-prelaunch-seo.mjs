import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const REPORTS = path.join(ROOT, 'reports')
const SITE_URL = 'https://mianfeitizi.biz'

const UTILITY_ROUTES = new Set([
  '/',
  '/404',
  '/tools/',
  '/sitemap/',
  '/about/',
  '/methodology/',
  '/sources/',
  '/disclaimer/',
  '/changelog/',
])

function walkHtml(dir) {
  const res = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!['_pagefind', 'assets'].includes(entry.name)) res.push(...walkHtml(full))
    } else if (entry.name.endsWith('.html')) {
      res.push(full)
    }
  }
  return res
}

function htmlFileToUrl(filePath) {
  let rel = filePath.replace(DIST, '').replace(/\\/g, '/')
  if (rel === '/index.html') return '/'
  if (rel.endsWith('/index.html')) return rel.slice(0, -'index.html'.length)
  return rel.replace(/\.html$/, '')
}

function stripNonProse(fragment) {
  return fragment
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<table[\s\S]*?<\/table>/gi, ' ')
    .replace(/<button[\s\S]*?<\/button>/gi, ' ')
    .replace(/<div[^>]*class="[^"]*ft-disclosure[^"]*"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<div[^>]*class="[^"]*ft-tool-box[^"]*"[\s\S]*?<\/div>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
}

function countHan(text) {
  const m = text.match(/\p{Script=Han}/gu)
  return m ? m.length : 0
}

function csvEscape(v) {
  const s = String(v ?? '')
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

if (!fs.existsSync(DIST)) {
  console.error('[ERROR] docs/.vitepress/dist 不存在，请先执行 npm run docs:build')
  process.exit(1)
}
fs.mkdirSync(REPORTS, { recursive: true })

const robotsPath = path.join(DIST, 'robots.txt')
const sitemapPath = path.join(DIST, 'sitemap.xml')
const htaccessPath = path.join(DIST, '.htaccess')

const robotsText = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : ''
const sitemapText = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : ''
const sitemapLocs = new Set([...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))

const htmlFiles = walkHtml(DIST)
const urlSet = new Set(htmlFiles.map(htmlFileToUrl))
const adjacency = new Map()
const records = []
const repairQueue = []
const titleMap = new Map()
const descMap = new Map()
const blockers = []

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8')
  const url = htmlFileToUrl(file)
  const isUtility = UTILITY_ROUTES.has(url)
  const expectedCanonical = url === '/' ? `${SITE_URL}/` : `${SITE_URL}${url}`

  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1]?.trim() || ''
  const description = (html.match(/<meta name="description" content="([^"]*)"/i) || [])[1]?.trim() || ''
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/i) || [])[1]?.trim() || ''
  const ogTitle = (html.match(/<meta property="og:title" content="([^"]*)"/i) || [])[1]?.trim() || ''
  const twitterCard = (html.match(/<meta name="twitter:card" content="([^"]*)"/i) || [])[1]?.trim() || ''
  const h1Count = [...html.matchAll(/<h1\b[^>]*>/gi)].length
  const hasNoindex = /<meta[^>]*name="robots"[^>]*noindex/i.test(html)

  if (title) {
    if (titleMap.has(title)) blockers.push(`S/A: Duplicate title on ${url} and ${titleMap.get(title)}`)
    else titleMap.set(title, url)
  } else {
    blockers.push(`A: Missing <title> on ${url}`)
  }

  if (description) {
    if (descMap.has(description)) blockers.push(`A: Duplicate description on ${url} and ${descMap.get(description)}`)
    else descMap.set(description, url)
  }

  if (url !== '/404' && canonical !== expectedCanonical) {
    blockers.push(`S: Canonical mismatch on ${url} (got ${canonical}, expected ${expectedCanonical})`)
  }
  if (url !== '/404' && (!ogTitle || !twitterCard)) {
    blockers.push(`B: Missing og:title or twitter:card on ${url}`)
  }
  if (url !== '/404' && !isUtility && h1Count !== 1) {
    blockers.push(`A: Expected 1 H1 on ${url}, found ${h1Count}`)
  }

  // JSON-LD check
  const ldTypes = []
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try {
      const obj = JSON.parse(m[1])
      ldTypes.push(obj['@type'] || 'Unknown')
    } catch (e) {
      blockers.push(`A: Invalid JSON-LD on ${url}: ${e.message}`)
    }
  }

  // Effective Han count
  let bodyKind = isUtility ? 'utility' : 'content'
  let effectiveHan = 0
  let hanPassed = true
  const bodyMarker = html.match(/data-(pillar|topic|article)-body/)
  if (bodyMarker) {
    bodyKind = bodyMarker[1]
    const startIdx = html.indexOf('>', html.indexOf(bodyMarker[0])) + 1
    const endTag = `<!-- /${bodyKind}-body -->`
    const endIdx = html.indexOf(endTag, startIdx)
    const rawBody = html.slice(startIdx, endIdx !== -1 ? endIdx : html.indexOf('</main>', startIdx))
    effectiveHan = countHan(stripNonProse(rawBody))
    if (!isUtility) {
      hanPassed = effectiveHan >= 10000
      if (!hanPassed) {
        blockers.push(`A: Content below 10,000 Han on ${url} (${effectiveHan})`)
        repairQueue.push({ url, bodyKind, effectiveHan, targetMinHan: 10000 })
      }
    }
  } else if (!isUtility) {
    blockers.push(`A: Missing data-*-body marker on content page ${url}`)
    hanPassed = false
    repairQueue.push({ url, bodyKind: 'missing', effectiveHan: 0, targetMinHan: 10000 })
  } else {
    const mainIdx = html.indexOf('<main')
    const mainEnd = html.indexOf('</main>', mainIdx)
    if (mainIdx !== -1 && mainEnd !== -1) {
      effectiveHan = countHan(stripNonProse(html.slice(mainIdx, mainEnd)))
    }
  }

  // Internal & external links
  const outLinks = new Set()
  for (const m of html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>/gi)) {
    const tag = m[0]
    const href = m[1]
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue
    if (/^https?:\/\//i.test(href)) {
      if (!href.startsWith(SITE_URL) && /gsyvipaff|sahude|aff|code=/i.test(href)) {
        const relAttr = (tag.match(/rel="([^"]*)"/i) || [])[1] || ''
        if (!relAttr.includes('nofollow') || !relAttr.includes('sponsored')) {
          blockers.push(`S: Commercial link missing rel="nofollow sponsored" on ${url}: ${href}`)
        }
      }
      continue
    }
    const cleanTarget = href.split('#')[0].split('?')[0]
    if (cleanTarget.startsWith('/')) {
      outLinks.add(cleanTarget)
      if (!urlSet.has(cleanTarget) && !fs.existsSync(path.join(DIST, cleanTarget.replace(/^\//, '')))) {
        blockers.push(`A: Dead internal link on ${url} -> ${cleanTarget}`)
      }
    }
  }
  adjacency.set(url, outLinks)

  const inSitemap = sitemapLocs.has(expectedCanonical)
  if (url !== '/404' && !inSitemap) {
    blockers.push(`S: ${url} missing from sitemap.xml`)
  }
  if (url === '/404' && inSitemap) {
    blockers.push('S: /404 must not be included in sitemap.xml')
  }

  records.push({
    url,
    bodyKind,
    indexPolicy: url === '/404' || hasNoindex ? 'noindex' : 'index,follow',
    inSitemap,
    canonicalOk: url === '/404' ? true : canonical === expectedCanonical,
    hasOgAndTwitter: Boolean(ogTitle && twitterCard),
    h1Count,
    ldTypes,
    effectiveHan,
    hanPassed,
  })
}

// BFS click depth from '/'
const depthMap = new Map([['/', 0]])
const queue = ['/']
while (queue.length > 0) {
  const cur = queue.shift()
  const d = depthMap.get(cur)
  for (const nxt of adjacency.get(cur) || []) {
    if (urlSet.has(nxt) && !depthMap.has(nxt)) {
      depthMap.set(nxt, d + 1)
      queue.push(nxt)
    }
  }
}

const unreachable = [...urlSet].filter((u) => u !== '/404' && !depthMap.has(u))
for (const u of unreachable) {
  blockers.push(`A: Unreachable orphan page from /: ${u}`)
}

// Write CSVs & JSONs
const invHeader = 'url,kind,index_policy,in_sitemap,canonical_ok,og_twitter_ok,h1_count,jsonld_types,click_depth'
const invLines = [invHeader]
for (const r of records) {
  invLines.push(
    [
      r.url,
      r.bodyKind,
      r.indexPolicy,
      r.inSitemap,
      r.canonicalOk,
      r.hasOgAndTwitter,
      r.h1Count,
      r.ldTypes.join(';'),
      depthMap.get(r.url) ?? 'unreachable',
    ]
      .map(csvEscape)
      .join(',')
  )
}
fs.writeFileSync(path.join(REPORTS, 'site-url-inventory.csv'), invLines.join('\n') + '\n')

const depthHeader = 'url,kind,effective_han,threshold_han,status'
const depthLines = [depthHeader]
for (const r of records) {
  const threshold = UTILITY_ROUTES.has(r.url) ? 0 : 10000
  const status = UTILITY_ROUTES.has(r.url) ? 'EXEMPT_UTILITY' : r.hanPassed ? 'PASS' : 'FAIL'
  depthLines.push([r.url, r.bodyKind, r.effectiveHan, threshold, status].map(csvEscape).join(','))
}
fs.writeFileSync(path.join(REPORTS, 'site-content-depth-audit.csv'), depthLines.join('\n') + '\n')

const validation = {
  checkedAt: new Date().toISOString(),
  siteUrl: SITE_URL,
  totalHtmlFiles: htmlFiles.length,
  sitemapUrlCount: sitemapLocs.size,
  robotsExists: fs.existsSync(robotsPath),
  htaccessExists: fs.existsSync(htaccessPath),
  unreachableCount: unreachable.length,
  blockerCount: blockers.length,
  blockers,
  localReleaseGate: blockers.length === 0 ? 'PASS' : 'FAIL',
  records,
}
fs.writeFileSync(path.join(REPORTS, 'prelaunch-seo-validation.json'), JSON.stringify(validation, null, 2))
fs.writeFileSync(path.join(REPORTS, 'content-repair-queue.json'), JSON.stringify({ checkedAt: validation.checkedAt, items: repairQueue }, null, 2))

const progress = {
  updatedAt: '2026-12-02',
  siteUrl: SITE_URL,
  domainSource: 'docs/.vitepress/config.mts (SITE_URL) + docs/public/.htaccess + docs/public/robots.txt',
  stage: blockers.length === 0 ? 'local-pass' : 'local-fail',
  localReleaseGate: blockers.length === 0 ? 'PASS' : 'FAIL',
  summary: {
    totalPages: htmlFiles.length,
    contentPagesPass10k: records.filter((r) => !UTILITY_ROUTES.has(r.url) && r.hanPassed).length,
    sitemapUrls: sitemapLocs.size,
    unreachablePages: unreachable.length,
    blockerCount: blockers.length,
  },
  onlinePending: [
    '部署 dist/ 至正式 Apache / CDN 主机并验证真实线上 HTTPS/301/404 响应头',
    '配置 Google Search Console、Bing Webmaster Tools、百度搜索资源平台、神马站长平台所有权验证并提交 https://mianfeitizi.biz/sitemap.xml',
  ],
}
fs.writeFileSync(path.join(REPORTS, 'prelaunch-seo-progress.json'), JSON.stringify(progress, null, 2))

console.log('=== 上线前 SEO/GEO 基础设施 V5.0 自动检测 ===')
console.log(`页面总数: ${htmlFiles.length} | Sitemap URL: ${sitemapLocs.size} | 不可达孤立页: ${unreachable.length} | 阻塞项: ${blockers.length}`)
if (blockers.length > 0) {
  for (const b of blockers) console.error(' [BLOCKER]', b)
  process.exit(1)
}
console.log('本地发布门槛: PASS (已输出 5 份机读/审计报告至 reports/)')
