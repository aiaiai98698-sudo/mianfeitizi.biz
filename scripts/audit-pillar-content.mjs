import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')

const PILLARS = [
  { url: '/free/', file: 'free/index.html', minHan: 10000 },
  { url: '/services/', file: 'services/index.html', minHan: 10000 },
  { url: '/trials/', file: 'trials/index.html', minHan: 10000 },
  { url: '/vpn/', file: 'vpn/index.html', minHan: 10000 },
  { url: '/devices/', file: 'devices/index.html', minHan: 10000 },
  { url: '/clients/', file: 'clients/index.html', minHan: 10000 },
  { url: '/safety/', file: 'safety/index.html', minHan: 10000 },
  { url: '/compare/', file: 'compare/index.html', minHan: 10000 },
  { url: '/alternatives/', file: 'alternatives/index.html', minHan: 10000 },
]

function extractPillarBody(html) {
  const startMarker = 'data-pillar-body'
  const idx = html.indexOf(startMarker)
  if (idx === -1) return ''
  const openEnd = html.indexOf('>', idx)
  if (openEnd === -1) return ''
  // Find matching end marker <!-- /pillar-body --> if present, else slice to </main>
  const endComment = html.indexOf('<!-- /pillar-body -->', openEnd)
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

console.log('=== 一级专题有效中文正文（data-pillar-body）字数审计 ===\n')
for (const p of PILLARS) {
  const target = path.join(DIST, p.file)
  if (!fs.existsSync(target)) {
    console.log(`${p.url.padEnd(16)} | 缺失构建产物 (${p.file})`)
    continue
  }
  const html = fs.readFileSync(target, 'utf8')
  const rawBody = extractPillarBody(html)
  const prose = stripNonProse(rawBody)
  const hanCount = countHan(prose)
  const gap = Math.max(0, p.minHan - hanCount)
  const status = rawBody ? (hanCount >= p.minHan ? 'PASS (>=10,000)' : `FAIL (差 ${gap} 字)`) : 'NO_MARKER'
  console.log(`${p.url.padEnd(16)} | 有效汉字: ${String(hanCount).padStart(6)} | ${status}`)
}
