import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'

export default function Contact() {
  return (
    <div className='w-full py-12 sm:py-16'>
      <header className='pb-10 border-b border-zinc-200/70 dark:border-zinc-800'>
        <p className='text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400 mb-3'>
          Get in Touch
        </p>
        <h1 className='text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white'>
          Contact
        </h1>
        <p className='mt-3 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl'>
          Based in Abu Dhabi, UAE. Open to conversations about AI engineering, LLM evaluation, test automation, and collaborations in the UAE.
        </p>
      </header>

      <div className='mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5'>
        <a
          href='https://www.linkedin.com/in/long-li-186447448/'
          target='_blank'
          rel='noreferrer'
          className='group rounded-2xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors'>
          <div className='text-indigo-600 dark:text-indigo-400 text-xl mb-3'>
            <i className='fab fa-linkedin' />
          </div>
          <div className='font-semibold text-zinc-950 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors'>
            LinkedIn ↗
          </div>
          <div className='text-sm text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed'>
            Best place to reach me for AI engineering roles and collaborations.
          </div>
        </a>

        <a
          href='https://github.com/longlicode'
          target='_blank'
          rel='noreferrer'
          className='group rounded-2xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors'>
          <div className='text-zinc-900 dark:text-zinc-100 text-xl mb-3'>
            <i className='fab fa-github' />
          </div>
          <div className='font-semibold text-zinc-950 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors'>
            GitHub ↗
          </div>
          <div className='text-sm text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed'>
            github.com/longlicode — public repositories and open data pipelines.
          </div>
        </a>
      </div>
    </div>
  )
}

export async function getStaticProps({ locale }) {
  const props = (await fetchGlobalAllData({ from: 'contact', locale })) || {}
  delete props.allPages
  return {
    props,
    revalidate: Number(BLOG.NEXT_REVALIDATE_SECOND) || 60
  }
}
