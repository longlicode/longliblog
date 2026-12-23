import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'

export default function LogoBar() {
  return (
    <div id='top-wrapper' className='flex items-center'>
      <SmartLink
        href='/'
        className='logo flex items-center gap-2.5 text-base md:text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 hover:opacity-85 transition-opacity'>
        <img
          src='/avatar.svg'
          alt={siteConfig('AUTHOR')}
          width={30}
          height={30}
          className='rounded-lg shadow-sm'
        />
        <span>{siteConfig('TITLE')}</span>
      </SmartLink>
    </div>
  )
}
