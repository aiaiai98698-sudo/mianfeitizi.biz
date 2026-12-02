import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DOCS = path.join(ROOT, 'docs')

let errors = 0
let checkedFiles = 0

function walk(dir, extList) {
  let results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (['node_modules', '.vitepress', 'dist', 'cache'].includes(entry.name)) continue
      results = results.concat(walk(full, extList))
    } else if (extList.some((ext) => entry.name.endsWith(ext))) {
      results.push(full)
    }
  }
  return results
}

console.log('=== FREE TIZI (mianfeitizi.biz) 自动验收检查 ===\n')

// 1. JSON 语法校验
for (const jsonFile of walk(path.join(ROOT, 'data'), ['.json']).concat(walk(path.join(ROOT, 'seo'), ['.json']))) {
  try {
    JSON.parse(fs.readFileSync(jsonFile, 'utf8'))
    checkedFiles++
  } catch (err) {
    console.error(`[FAIL] JSON 解析失败: ${path.relative(ROOT, jsonFile)} -> ${err.message}`)
    errors++
  }
}

// 2. Markdown 内容、价格边界与推广链接合规检查
const mdFiles = walk(DOCS, ['.md'])
for (const md of mdFiles) {
  const rel = path.relative(ROOT, md)
  const content = fs.readFileSync(md, 'utf8')
  checkedFiles++

  if (content.trim().length < 80) {
    console.error(`[FAIL] 疑似空白或过短页面: ${rel}`)
    errors++
  }

  if (/99\s*元\s*\/\s*月|每月\s*247\s*GB/i.test(content)) {
    console.error(`[FAIL] 检测到错误价格/流量周期表述: ${rel}`)
    errors++
  }

  if (content.includes('gsyvipaff.com') && !content.includes('nofollow sponsored noopener')) {
    console.error(`[FAIL] 推广链接缺少 rel="nofollow sponsored noopener": ${rel}`)
    errors++
  }
}

// 3. 构建产物检查（若已执行 build:all）
const distDir = path.join(DOCS, '.vitepress', 'dist')
if (fs.existsSync(distDir)) {
  const requiredDist = ['index.html', 'sitemap.xml', 'robots.txt', '.htaccess', '404.html']
  for (const f of requiredDist) {
    if (!fs.existsSync(path.join(distDir, f))) {
      console.error(`[FAIL] 构建产物缺失: docs/.vitepress/dist/${f}`)
      errors++
    }
  }
  if (!fs.existsSync(path.join(distDir, '_pagefind'))) {
    console.warn('[WARN] 未检测到 _pagefind 索引目录，请运行 npm run search:index')
  }
} else {
  console.log('[INFO] 尚未检测到 docs/.vitepress/dist，跳过构建产物检查（请先运行 npm run build:all）。')
}

console.log(`\n检查完成：共扫描 ${checkedFiles} 个文件，错误数：${errors}`)
if (errors > 0) process.exit(1)
