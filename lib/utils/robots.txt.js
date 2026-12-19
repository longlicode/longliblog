import fs from 'fs'
import BLOG from '@/blog.config'
import { CUSTOM_ROBOTS_GROUPS } from './robots.custom'

export function generateRobotsTxt(props) {
  const { siteInfo, NOTION_CONFIG } = props || {}
  const LINK = String(
    process.env.NEXT_PUBLIC_LINK ||
      NOTION_CONFIG?.LINK ||
      siteInfo?.link ||
      BLOG.LINK ||
      'https://dragonll.com'
  ).replace(/\/+$/, '')
  const content = [
    '# *',
    'User-agent: *',
    'Allow: /',
    'Disallow: /*?theme=*',
    'Disallow: /api/',
    '',
    // dragonll.com custom rules, see ./robots.custom.js
    ...CUSTOM_ROBOTS_GROUPS.flatMap(group => [...group, '']),
    `# Host`,
    `Host: ${LINK}`,
    '',
    `# Sitemaps`,
    `Sitemap: ${LINK}/sitemap.xml`,
    ''
  ].join('\n')
  try {
    fs.mkdirSync('./public', { recursive: true })
    fs.writeFileSync('./public/robots.txt', content)
  } catch (error) {
    // 在vercel运行环境是只读的，这里会报错；
    // 但在vercel编译阶段、或VPS等其他平台这行代码会成功执行
  }
}
