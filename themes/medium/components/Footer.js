import { siteConfig } from '@/lib/config'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='z-10 border-t border-zinc-200/70 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 flex-shrink-0 w-full mt-20'>
      <div className='max-w-[840px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400'>
        <div>© {currentYear} {siteConfig('AUTHOR')}</div>
        <div className='flex items-center gap-6'>
          <a
            href='https://github.com/longlicode'
            target='_blank'
            rel='noreferrer'
            className='hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors'>
            GitHub
          </a>
          <a
            href='https://www.linkedin.com/in/long-li-186447448/'
            target='_blank'
            rel='noreferrer'
            className='hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors'>
            LinkedIn
          </a>
          <a
            href='/rss/feed.xml'
            target='_blank'
            rel='noreferrer'
            className='hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors'>
            RSS
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
