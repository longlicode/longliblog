import Collapse from '@/components/Collapse'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useRef, useState } from 'react'
import LogoBar from './LogoBar'
import { MenuBarMobile } from './MenuBarMobile'

const NAV_LINKS = [
  { name: 'Articles', href: '/' },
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
    if (href === '/about') return router.asPath === '/about' || router.asPath.includes('15841bdc-a0d1-8091-af1f-f00a36939d24')
    return router.asPath === href || router.asPath.startsWith(href + '/')
  }

  return (
    <header
      id='top-nav'
      className={'sticky top-0 w-full z-40 border-b border-slate-100 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md ' + className}>
      <div className='max-w-5xl mx-auto flex w-full h-16 px-6 items-center justify-between'>
        <LogoBar {...props} />

        {/* Desktop nav */}
        <nav className='hidden md:flex items-center gap-7'>
          {NAV_LINKS.map(link => (
            <SmartLink
              key={link.href}
              href={link.href}
              className={
                'text-sm font-medium transition-colors ' +
                (isActive(link.href)
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white')
              }>
              {link.name}
            </SmartLink>
          ))}
          <a
            href='https://github.com/longlicode'
            target='_blank'
            rel='noreferrer'
            aria-label='GitHub'
            className='text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors text-base'>
            <i className='fab fa-github' />
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type='button'
          aria-label='Toggle menu'
          onClick={toggleMenuOpen}
          className='md:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900'>
          <i className={isOpen ? 'fas fa-times text-lg' : 'fas fa-bars text-lg'} />
        </button>
      </div>

      {/* Mobile drawer */}
      <Collapse
        type='vertical'
        collapseRef={collapseRef}
        isOpen={isOpen}
        className='md:hidden'>
        <div className='bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 px-6 py-3'>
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
