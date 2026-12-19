import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'

/**
 * dragonll.com /projects
 * Lists public GitHub projects. Add project cards here as they are ready.
 */
const GITHUB = 'https://github.com/longlicode'

export default function Projects() {
  return (
    <div className='w-full max-w-3xl mx-auto px-4 py-6'>
      <article className='bg-white dark:bg-gray-900 shadow rounded px-6 py-8'>
        <h1 className='text-3xl font-serif mb-4'>Projects</h1>
        <p className='mb-4 leading-7'>
          I build tools and automation around software testing and AI. Selected
          projects will be written up here.
        </p>
        <p className='leading-7'>
          In the meantime, you can see my public code on{' '}
          <a
            className='underline text-blue-600 dark:text-blue-400'
            href={GITHUB}
            target='_blank'
            rel='noreferrer'>
            GitHub
          </a>
          .
        </p>
      </article>
    </div>
  )
}

export async function getStaticProps({ locale }) {
  const props = (await fetchGlobalAllData({ from: 'projects', locale })) || {}
  delete props.allPages
  return {
    props,
    revalidate: Number(BLOG.NEXT_REVALIDATE_SECOND) || 60
  }
}
