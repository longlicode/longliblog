import SmartLink from '@/components/SmartLink'

const MOBILE_LINKS = [
  { name: 'Writing', href: '/' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Search', href: '/search' }
]

export const MenuBarMobile = ({ onClose }) => {
  return (
    <nav id='nav' className='flex flex-col space-y-1'>
      {MOBILE_LINKS.map(link => (
        <SmartLink
          key={link.href}
          href={link.href}
          onClick={onClose}
          className='py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400'>
          {link.name}
        </SmartLink>
      ))}
      <a
        href='https://github.com/longlicode'
        target='_blank'
        rel='noreferrer'
        className='py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white flex items-center gap-2'>
        <i className='fab fa-github' />
        <span>GitHub</span>
      </a>
    </nav>
  )
}
