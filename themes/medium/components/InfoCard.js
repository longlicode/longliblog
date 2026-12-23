import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import SocialButton from './SocialButton'

const InfoCard = () => {
  return (
    <div id='info-card' className='py-4'>
      <div className='flex flex-col items-start'>
        <SmartLink
          href='/about'
          className='hover:opacity-90 transition-opacity mb-4'>
          <img
            src='/avatar.svg'
            width={72}
            height={72}
            alt={siteConfig('AUTHOR')}
            className='rounded-2xl shadow-sm ring-1 ring-slate-900/5'
          />
        </SmartLink>
        <div className='text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100'>
          {siteConfig('AUTHOR')}
        </div>
        <div className='text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5 mb-3'>
          Abu Dhabi, UAE · MSc AI
        </div>
        <p className='text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5'>
          {siteConfig('BIO')}
        </p>
        <SocialButton />
      </div>
    </div>
  )
}

export default InfoCard
