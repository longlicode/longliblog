import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'

export default function LogoBar() {
  return (
    <div id='top-wrapper' className='flex items-center'>
      <SmartLink
        href='/'
        className='logo group flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 hover:opacity-90 transition-opacity'>
        <img
          src='/avatar.svg'
          alt={siteConfig('AUTHOR')}
          width={28}
          height={28}
          className='rounded-[8px] shadow-sm ring-1 ring-black/10 dark:ring-white/10'
        />
        <span>{siteConfig('TITLE')}</span>
      </SmartLink>
    </div>
  )
}
