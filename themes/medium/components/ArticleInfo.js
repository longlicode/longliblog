import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { getPostCover, isAboutPost } from '../lib/postCovers'
import CategoryItem from './CategoryItem'

export default function ArticleInfo(props) {
  const { post } = props
  const cover = getPostCover(post)
  const about = isAboutPost(post)

  return (
    <header className='pt-10 pb-8 border-b border-zinc-200/70 dark:border-zinc-800 mb-8'>
      <div className='flex items-center flex-wrap gap-2.5 text-xs text-zinc-500 dark:text-zinc-400 mb-4'>
        {!about && post?.publishDay && (
          <time className='font-medium'>{post.publishDay}</time>
        )}
        {!about && post?.category && (
          <>
            <span className='text-zinc-300 dark:text-zinc-700'>·</span>
            <CategoryItem category={post.category} />
          </>
        )}
        {about && (
          <span className='text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400'>
            Profile
          </span>
        )}
      </div>

      <h1 className='text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 leading-[1.15]'>
        {post?.title}
      </h1>

      {post?.summary && !about && (
        <p className='mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed'>
          {post.summary}
        </p>
      )}

      <div className='mt-6 flex items-center gap-3'>
        <SmartLink href='/about' className='flex items-center gap-2.5 group'>
          <img
            src='/avatar.svg'
            width={28}
            height={28}
            alt={siteConfig('AUTHOR')}
            className='rounded-lg ring-1 ring-black/10 dark:ring-white/10'
          />
          <span className='text-sm font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors'>
            {siteConfig('AUTHOR')}
          </span>
        </SmartLink>
        {!about && post?.lastEditedDay && post.lastEditedDay !== post.publishDay && (
          <span className='text-xs text-zinc-400 dark:text-zinc-500'>
            · Updated {post.lastEditedDay}
          </span>
        )}
      </div>

      {cover && !about && (
        <div className='mt-8 overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-sm'>
          <img
            src={cover}
            alt={post?.title}
            className='w-full aspect-[16/8.2] object-cover'
          />
        </div>
      )}
    </header>
  )
}
