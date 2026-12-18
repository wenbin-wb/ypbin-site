import { access, readdir, readFile } from 'node:fs/promises'
import { dirname, extname, join, relative, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const scanRoots = ['docs', 'README.md']
const extensions = new Set(['.md', '.vue', '.ts', '.css', '.html', '.svg'])
const violations = []
const rules = [
  // 域名必须带边界：否则 `evil-googleapis.com` / `unpkg.com.attacker.net` 也会命中，
  // 让这条内容检查失真（CodeQL js/regex/missing-regexp-anchor 亦对此报警）
  { name: '外部字体或 CDN', pattern: /(?:^|[^a-z0-9.-])(?:fonts\.(?:googleapis|gstatic)\.com|cdn\.jsdelivr\.net|unpkg\.com)(?![a-z0-9.-])/i, referenceAllowed: true },
  { name: '禁止的 UI 依赖', pattern: /(?:@vben\/|tailwindcss|pinia|ant-design-vue)/i, referenceAllowed: true },
  { name: '未经证实的 SLA', pattern: /(?:99\.9+%\s*(?:SLA|可用性)|企业级 SLA|零停机保证)/i },
  { name: '未经证实的客户或规模指标', pattern: /(?:服务超过\s*\d+\s*(?:客户|企业)|已有\s*\d+\s*(?:客户|企业)|每秒处理\s*\d+)/i },
  { name: '虚构产品截图引用', pattern: /screenshots\/(?:mock|fake|placeholder)[^\s)'\"]*\.(?:png|jpe?g|webp)/i },
  { name: '未经证实的 admin 可观测性声明', pattern: /admin\s*(?:已经|已)\s*(?:接入|集成).{0,20}(?:actuator|observability)/i },
  // 这两条原先是 SKILL.md 里的文字规则，但 check:content 实际从未检查过。
  // 现在把它们落到门禁里，文本只保留「为什么」和少量无法机检的约束。
  { name: '参考项目品牌词', pattern: /\b(?:blade|continew)\b/i },
  { name: '未完成占位符', pattern: /\b(?:TODO|FIXME)\b|待补充|敬请期待/ }
]

async function collect(path) {
  const normalized = path.replaceAll('\\', '/')
  if (
    normalized.includes('/docs/.vitepress/dist') ||
    normalized.includes('/docs/.vitepress/cache')
  ) {
    return []
  }
  const stat = await import('node:fs/promises').then(({ stat }) => stat(path))
  if (stat.isFile()) return [path]
  const entries = await readdir(path, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map((entry) => collect(join(path, entry.name))),
  )
  return nested.flat()
}

/**
 * 解析 Markdown 内部链接（跳过代码围栏、外链与纯锚点）。
 * VitePress 的站内路由以 docs/ 为根；/foo/ 既可指向 docs/foo/index.md，
 * 也可指向 docs/public/foo（静态资源）。
 */
async function deadLinks(filePath, content) {
  const links = new Set()
  let fenced = false
  for (const line of content.split('\n')) {
    if (/^\s*```/.test(line)) {
      fenced = !fenced
      continue
    }
    if (fenced) continue
    for (const match of line.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+['"][^)]*['"])?\)/g)) {
      links.add(match[1].replace(/^<|>$/g, ''))
    }
  }

  const missing = []
  for (const link of links) {
    if (
      !link ||
      link.startsWith('#') ||
      link.startsWith('//') ||
      /^[a-z][a-z\d+.-]*:/i.test(link) ||
      link.includes('{{') ||
      link.includes('<')
    ) {
      continue
    }
    const clean = link.split('#')[0].split('?')[0]
    if (!clean) continue
    const base = clean.startsWith('/')
      ? join(root, 'docs', clean)
      : resolve(dirname(filePath), clean)
    const candidates = [
      base,
      `${base}.md`,
      join(base, 'index.md'),
      join(base, 'index.html'),
      join(root, 'docs', 'public', clean),
    ]
    const found = await Promise.all(
      candidates.map(async (candidate) => {
        try {
          await access(candidate)
          return true
        } catch {
          return false
        }
      }),
    )
    if (!found.some(Boolean)) missing.push(link)
  }
  return missing
}

for (const target of scanRoots) {
  for (const file of await collect(resolve(root, target))) {
    if (!extensions.has(extname(file))) continue
    const content = await readFile(file, 'utf8')
    const filePath = relative(root, file)
    // 配置参考与 admin/admin-ui 文档涉及技术栈与部署,豁免"引用类"规则
    const isReferenceAllowed = /(?:docs[\\/]guide[\\/]config[\\/]|docs[\\/]guide[\\/]admin-ui[\\/]|docs[\\/]guide[\\/]admin[\\/])/.test(filePath)
    for (const rule of rules) {
      if (rule.referenceAllowed && isReferenceAllowed) continue
      if (rule.pattern.test(content)) violations.push(`${filePath}: ${rule.name}`)
    }
    if (extname(file) === '.md') {
      for (const link of await deadLinks(file, content)) {
        violations.push(`${filePath}: 内部死链 -> ${link}`)
      }
    }
  }
}

if (violations.length > 0) {
  console.error(violations.join('\n'))
  process.exit(1)
}

console.log('Content scan passed.')
