import Collapse from '@/components/Collapse'
import DarkModeButton from '@/components/DarkModeButton'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useRef, useState } from 'react'
import LogoBar from './LogoBar'
import { MenuBarMobile } from './MenuBarMobile'

const NAV_LINKS = [
  { name: 'Writing', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' }
]

export default function TopNavBar(props) {
  const { className = '' } = props
  const [isOpen, changeShow] = useState(false)
  const collapseRef = useRef(null)
  const router = useRouter()

  const toggleMenuOpen = () => changeShow(!isOpen)

  const isActive = href => {
    if (href === '/') return router.asPath === '/' || router.asPath.startsWith('/page/')
    if (href === '/about') {
      return (
        router.asPath === '/about' ||
        router.asPath.includes('15841bdc-a0d1-8091-af1f-f00a36939d24')
      )
    }
    return router.asPath === href || router.asPath.startsWith(href + '/')
  }

  return (
    <header
      id='top-nav'
      className={
        'sticky top-0 w-full z-40 border-b border-zinc-200/70 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl ' +
        className
      }>
      <div className='max-w-[840px] mx-auto flex w-full h-16 px-5 sm:px-8 items-center justify-between'>
        <LogoBar {...props} />

        {/* Desktop navigation */}
        <div className='hidden md:flex items-center gap-6'>
          <nav className='flex items-center gap-6'>
            {NAV_LINKS.map(link => (
              <SmartLink
                key={link.href}
                href={link.href}
                className={
                  'text-sm font-medium transition-colors ' +
                  (isActive(link.href)
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100')
                }>
                {link.name}
              </SmartLink>
            ))}
          </nav>

          <span className='h-4 w-px bg-zinc-200 dark:bg-zinc-800' />

          <div className='flex items-center gap-3.5 text-zinc-500 dark:text-zinc-400'>
            <SmartLink
              href='/search'
              aria-label='Search'
              className='hover:text-zinc-900 dark:hover:text-white transition-colors p-1'>
              <i className='fas fa-search text-[13px]' />
            </SmartLink>
            <a
              href='https://github.com/longlicode'
              target='_blank'
              rel='noreferrer'
              aria-label='GitHub'
              className='hover:text-zinc-900 dark:hover:text-white transition-colors p-1'>
              <i className='fab fa-github text-[15px]' />
            </a>
            <div className='p-1'>
              <DarkModeButton className='text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white' />
            </div>
          </div>
        </div>

        {/* Mobile actions */}
        <div className='flex md:hidden items-center gap-3'>
          <DarkModeButton className='text-zinc-600 dark:text-zinc-300' />
          <button
            type='button'
            aria-label='Toggle menu'
            onClick={toggleMenuOpen}
            className='p-2 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'>
            <i className={isOpen ? 'fas fa-times text-base' : 'fas fa-bars text-base'} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <Collapse
        type='vertical'
        collapseRef={collapseRef}
        isOpen={isOpen}
        className='md:hidden'>
        <div className='bg-white dark:bg-zinc-950 border-t border-zinc-200/70 dark:border-zinc-800 px-5 py-3'>
          <MenuBarMobile
            {...props}
            onClose={() => changeShow(false)}
            onHeightChange={param =>
              collapseRef.current?.updateCollapseHeight(param)
            }
          />
        </div>
      </Collapse>
    </header>
  )
}
