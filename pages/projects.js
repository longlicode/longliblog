import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'

const PROJECTS = [
  {
    title: 'mealkitdeals.com — Meal-Kit Promo Radar',
    role: 'Data Pipeline & Static Web App',
    problem:
      'Meal-kit promotions are scattered across dozens of brand websites and change frequently, making side-by-side comparison tedious.',
    built:
      'An open-source pipeline that scrapes official public promotion pages, exports structured JSON/CSV open data, and compiles a static site with per-brand pages, a comparison table, and buyer guides. Missing prices, codes, or expiry dates stay explicitly blank rather than being guessed.',
    tech: ['Python 3.11+', 'GitHub Actions (6h schedule)', 'Cloudflare Pages', 'Open CSV/JSON'],
    outcome:
      'Live in production with automated refreshes every 6 hours and zero runtime LLM or paid scraping API dependency.',
    links: [
      { label: 'Live Site', href: 'https://mealkitdeals.com/' },
      { label: 'Pipeline Repo', href: 'https://github.com/longlicode/hellofresh-deals-promo-radar' },
      { label: 'Open Data', href: 'https://github.com/longlicode/mealkitdeals-open-data' }
    ]
  },
  {
    title: 'Arabic Letters Pronunciation Player',
    role: 'Single-Purpose Language Tool',
    problem:
      'Practicing the 28 Arabic letters from textbook videos meant manually clicking through clips, breaking focus and making repetition awkward.',
    built:
      'A focused browser player embedded in this site that loops pronunciation videos across all 28 Arabic letters, with Smart mode (advances on video end), Timed mode, custom loop counts, an interactive letter grid, progress tracking, and dark mode.',
    tech: ['Next.js', 'React', 'HTML5 Video', 'JavaScript'],
    outcome: 'Live web utility used for daily Arabic pronunciation practice.',
    links: [{ label: 'Try the Player', href: '/arabic-player', internal: true }]
  },
  {
    title: 'Cross-Platform Test Automation Frameworks',
    role: 'Test Development Engineering',
    problem:
      'Ensuring reliability across multi-platform APIs, admin consoles, mobile mini-program bridges, and enterprise data ingestion pipelines.',
    built:
      'Built a Python automation framework using pytest and Playwright for web admin console workflows, extended with Appium for Android and iOS mobile testing, alongside automated HTTP API suites for mini-program platforms. Previously automated Microsoft SCOM agent tests across Linux, AIX, and Solaris and tested Microsoft Purview data ingestion from Snowflake and Salesforce.',
    tech: ['Python', 'pytest', 'Playwright', 'Appium', 'HTTP API Testing'],
    outcome: 'Production quality engineering across mobile, web, and enterprise infrastructure environments.',
    links: []
  },
  {
    title: 'dragonll.com — Personal Engineering Site',
    role: 'Personal Blog & Performance Optimization',
    problem:
      'Wanted a fast, clean personal engineering site authored in Notion without sacrificing load speed, SEO, or visual control.',
    built:
      'Customized NotionNext (Next.js) backed by a Notion database and deployed on Vercel behind Cloudflare. Redesigned into a centered single-column editorial layout with custom SVG cover art, monogram branding, real HTTP 404 routing, and mobile performance optimizations.',
    tech: ['Next.js', 'NotionNext', 'Notion API', 'Vercel', 'Cloudflare'],
    outcome:
      'Improved mobile Lighthouse performance from 73 to 85 and cut Largest Contentful Paint from 7.4s to ~3s.',
    links: [{ label: 'Source Repo', href: 'https://github.com/longlicode/longliblog' }]
  }
]

export default function Projects() {
  return (
    <div className='w-full py-12 sm:py-16'>
      <header className='pb-10 border-b border-zinc-200/70 dark:border-zinc-800'>
        <p className='text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-3'>
          Selected Work
        </p>
        <h1 className='text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white'>
          Projects
        </h1>
        <p className='mt-3 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl'>
          Tools, automation pipelines, and test engineering systems I have built. Public repositories live on{' '}
          <a
            href='https://github.com/longlicode'
            target='_blank'
            rel='noreferrer'
            className='text-zinc-900 dark:text-zinc-100 underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-4 hover:decoration-indigo-500 font-medium'>
            GitHub
          </a>
          .
        </p>
      </header>

      <div className='mt-10 space-y-6'>
        {PROJECTS.map(project => (
          <article
            key={project.title}
            className='rounded-2xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors'>
            <div className='flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5'>
              <h2 className='text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50'>
                {project.title}
              </h2>
              <span className='text-xs font-medium text-indigo-600 dark:text-indigo-400'>
                {project.role}
              </span>
            </div>

            <div className='mt-4 space-y-2.5 text-sm leading-7 text-zinc-600 dark:text-zinc-300'>
              <p>
                <span className='font-semibold text-zinc-900 dark:text-zinc-100'>Problem: </span>
                {project.problem}
              </p>
              <p>
                <span className='font-semibold text-zinc-900 dark:text-zinc-100'>What I built: </span>
                {project.built}
              </p>
              <p>
                <span className='font-semibold text-zinc-900 dark:text-zinc-100'>Outcome: </span>
                {project.outcome}
              </p>
            </div>

            <div className='mt-5 flex flex-wrap gap-2'>
              {project.tech.map(t => (
                <span
                  key={t}
                  className='inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-zinc-100 text-zinc-700 border border-zinc-200/80 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800'>
                  {t}
                </span>
              ))}
            </div>

            {project.links.length > 0 && (
              <div className='mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap gap-5'>
                {project.links.map(l => (
                  <a
                    key={l.href}
                    href={l.href}
                    target={l.internal ? undefined : '_blank'}
                    rel={l.internal ? undefined : 'noreferrer'}
                    className='text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors'>
                    {l.label} {l.internal ? '→' : '↗'}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

export async function getStaticProps({ locale }) {
  const props = (await fetchGlobalAllData({ from: 'projects', locale })) || {}
  delete props.allPages
  return {
    props,
    revalidate: Number(BLOG.NEXT_REVALIDATE_SECOND) || 60
  }
}
