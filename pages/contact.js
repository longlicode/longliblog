import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'

export default function Contact() {
  return (
    <div className='w-full py-10'>
      <header className='pb-8 border-b border-slate-100 dark:border-slate-800'>
        <p className='text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3'>
          Get in Touch
        </p>
        <h1 className='text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50'>
          Contact
        </h1>
        <p className='mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl'>
          Based in Abu Dhabi, UAE. Open to conversations about AI engineering, LLM evaluation, test automation, and collaborations in the UAE.
        </p>
      </header>

      <div className='mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4'>
        <a
          href='https://www.linkedin.com/in/long-li-186447448/'
          target='_blank'
          rel='noreferrer'
          className='rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors'>
          <div className='text-indigo-600 dark:text-indigo-400 text-xl mb-2'>
            <i className='fab fa-linkedin' />
          </div>
          <div className='font-semibold text-slate-900 dark:text-slate-100'>LinkedIn</div>
          <div className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
            Best place to reach me for roles and collaborations ↗
          </div>
        </a>

        <a
          href='https://github.com/longlicode'
          target='_blank'
          rel='noreferrer'
          className='rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors'>
          <div className='text-slate-900 dark:text-slate-100 text-xl mb-2'>
            <i className='fab fa-github' />
          </div>
          <div className='font-semibold text-slate-900 dark:text-slate-100'>GitHub</div>
          <div className='text-sm text-slate-500 dark:text-slate-400 mt-1'>
            github.com/longlicode — public repos &amp; open data ↗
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
