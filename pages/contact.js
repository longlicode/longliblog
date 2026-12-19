import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'

/**
 * dragonll.com /contact
 */
const LINKEDIN = 'https://www.linkedin.com/in/long-li-186447448/'
const GITHUB = 'https://github.com/longlicode'
const ABOUT = '/article/15841bdc-a0d1-8091-af1f-f00a36939d24'

export default function Contact() {
  return (
    <div className='w-full max-w-3xl mx-auto px-4 py-6'>
      <article className='bg-white dark:bg-gray-900 shadow rounded px-6 py-8'>
        <h1 className='text-3xl font-serif mb-4'>Contact</h1>
        <p className='mb-4 leading-7'>
          The best way to reach me is on LinkedIn. You can also find my code on
          GitHub.
        </p>
        <ul className='list-disc pl-6 leading-8'>
          <li>
            <a
              className='underline text-blue-600 dark:text-blue-400'
              href={LINKEDIN}
              target='_blank'
              rel='noreferrer'>
              LinkedIn: Long Li
            </a>
          </li>
          <li>
            <a
              className='underline text-blue-600 dark:text-blue-400'
              href={GITHUB}
              target='_blank'
              rel='noreferrer'>
              GitHub: longlicode
            </a>
          </li>
          <li>
            <a className='underline text-blue-600 dark:text-blue-400' href={ABOUT}>
              About me
            </a>
          </li>
        </ul>
      </article>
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
