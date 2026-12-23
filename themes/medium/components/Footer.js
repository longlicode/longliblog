import DarkModeButton from '@/components/DarkModeButton'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const since = siteConfig('SINCE') || 2024
  const copyrightDate =
    parseInt(since) < currentYear ? since + '–' + currentYear : currentYear

  return (
    <footer className='z-10 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 flex-shrink-0 w-full py-10 px-6 mt-12'>
      <div className='max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400'>
        <div className='flex items-center gap-2'>
          <span>© {copyrightDate} {siteConfig('AUTHOR')}</span>
          <span className='text-slate-300 dark:text-slate-700'>·</span>
          <span>Abu Dhabi, UAE</span>
        </div>
        <div className='flex items-center gap-5'>
          <SmartLink href='/projects' className='hover:text-slate-900 dark:hover:text-white transition-colors'>
            Projects
          </SmartLink>
          <SmartLink href='/about' className='hover:text-slate-900 dark:hover:text-white transition-colors'>
            About
          </SmartLink>
          <SmartLink href='/contact' className='hover:text-slate-900 dark:hover:text-white transition-colors'>
            Contact
          </SmartLink>
          <a
            href='https://github.com/longlicode'
            target='_blank'
            rel='noreferrer'
            className='hover:text-slate-900 dark:hover:text-white transition-colors'>
            GitHub
          </a>
          <DarkModeButton />
        </div>
      </div>
    </footer>
  )
}

export default Footer
