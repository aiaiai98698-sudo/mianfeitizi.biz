import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const PROGRESS_PATH = path.join(ROOT, 'reports', 'secondary-upgrade-progress.json')
const OUT_JSON = path.join(ROOT, 'reports', 'secondary-content-count.json')

function extractTopicBody(html) {
  const startMarker = 'data-topic-body'
  const idx = html.indexOf(startMarker)
  if (idx === -1) return null
  const openEnd = html.indexOf('>', idx)
  if (openEnd === -1) return null
  const endComment = html.indexOf('<!-- /topic-body -->', openEnd)
  const mainEnd = html.indexOf('</main>', openEnd)
  const endIdx = endComment !== -1 ? endComment : mainEnd !== -1 ? mainEnd : html.length
  return html.slice(openEnd + 1, endIdx)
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
  const matches = text.match(/\p{Script=Han}/gu)
  return matches ? matches.length : 0
}

if (!fs.existsSync(DIST)) {
  console.error('[ERROR] 未找到 docs/.vitepress/dist，请先执行 npm run docs:build')
  process.exit(1)
}

const progress = JSON.parse(fs.readFileSync(PROGRESS_PATH, 'utf8'))
const results = []
let hasActiveFailure = false

console.log('=== 二级专题 Topic Hub 有效中文正文（data-topic-body）字数审计 ===\n')

for (const topic of progress.topics) {
  const clean = topic.url.replace(/^\//, '').replace(/\/$/, '')
  const htmlRel = topic.url.endsWith('/') ? `${clean}/index.html` : `${clean}.html`
  const target = path.join(DIST, htmlRel)

  if (!fs.existsSync(target)) {
    results.push({ url: topic.url, status: 'MISSING_HTML', effectiveHan: 0, targetMinHan: topic.targetMinHan })
    console.log(`${topic.url.padEnd(34)} | MISSING (${htmlRel})`)
    continue
  }

  const html = fs.readFileSync(target, 'utf8')
  const rawBody = extractTopicBody(html)
  if (!rawBody) {
    results.push({ url: topic.url, status: 'NO_MARKER', effectiveHan: 0, targetMinHan: topic.targetMinHan })
    console.log(`${topic.url.padEnd(34)} | 有效汉字:      0 | NO_MARKER (${topic.status})`)
    continue
  }

  const prose = stripNonProse(rawBody)
  const effectiveHan = countHan(prose)
  const gap = Math.max(0, topic.targetMinHan - effectiveHan)
  const passed = effectiveHan >= topic.targetMinHan
  if (!passed && topic.status === '章节写作中') hasActiveFailure = true

  results.push({
    url: topic.url,
    htmlFile: htmlRel,
    effectiveHan,
    targetMinHan: topic.targetMinHan,
    remainingHan: gap,
    passed,
  })
  console.log(
    `${topic.url.padEnd(34)} | 有效汉字: ${String(effectiveHan).padStart(6)} | ${
      passed ? 'PASS (>=10,000)' : `FAIL (差 ${gap} 字)`
    }`
  )
}

fs.writeFileSync(OUT_JSON, JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2))
console.log(`\n已输出机器可读计数报告: reports/secondary-content-count.json`)
if (hasActiveFailure) process.exit(1)
