/**
 * dragonll.com 自己的 robots.txt 附加规则（AI 爬虫策略与屏蔽名单）。
 *
 * 为什么单独放一个文件：上游的 lib/utils/robots.txt.js 会不定期重写，
 * 以前自定义规则直接写在那个文件里，每次上游改动都会冲突、同步暂停。
 * 现在上游文件只保留一行引用，自定义规则都在这里，之后同步不容易再冲突。
 *
 * 每一项是一组 robots.txt 行；生成时会追加在上游规则之后、Host / Sitemap 之前。
 */
export const CUSTOM_ROBOTS_GROUPS = [
  ['# OpenAI GPT (ChatGPT)', 'User-agent: GPTBot', 'Allow: /', 'Crawl-delay: 10'],
  ['# Google AI (Gemini)', 'User-agent: Google-Extended', 'Allow: /'],
  ['# Anthropic Claude', 'User-agent: Claude-Web', 'Allow: /', 'Crawl-delay: 10'],
  ['# Common Crawl (研究用途)', 'User-agent: CCBot', 'Allow: /', 'Crawl-delay: 20'],
  ['# Block aggressive scrapers', 'User-agent: SemrushBot', 'Disallow: /'],
  ['', 'User-agent: AhrefsBot', 'Disallow: /'],
  [
    '# Protect admin/private areas',
    'User-agent: *',
    'Disallow: /admin/',
    'Disallow: /api/private/',
    'Disallow: /*.json$'
  ]
]
