import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import { getPostCover } from '../lib/postCovers'
import CategoryItem from './CategoryItem'
import TagItemMini from './TagItemMini'

const BlogPostCard = ({ post, featured = false }) => {
  const cover = getPostCover(post)

  if (featured) {
    return (
      <article
        key={post.id}
        className='group relative rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md transition-all duration-200'>
        {cover && (
          <SmartLink href={post?.href} className='block overflow-hidden border-b border-zinc-200/70 dark:border-zinc-800'>
            <img
              src={cover}
              alt={post.title}
              className='w-full aspect-[16/8.2] object-cover group-hover:scale-[1.015] transition-transform duration-300'
            />
          </SmartLink>
        )}
        <div className='p-6 sm:p-8'>
          <div className='flex items-center flex-wrap gap-2.5 text-xs mb-3'>
            <span className='inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200/80 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800/70'>
              Featured
            </span>
            <time className='text-zinc-500 dark:text-zinc-400 font-medium'>
              {post.date?.start_date}
            </time>
            {siteConfig('MEDIUM_POST_LIST_CATEGORY', null, CONFIG) && post.category && (
              <>
                <span className='text-zinc-300 dark:text-zinc-700'>·</span>
                <CategoryItem category={post.category} />
              </>
            )}
          </div>

          <SmartLink href={post?.href} className='block'>
            <h2 className='text-2xl sm:text-[26px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug'>
              {post.title}
            </h2>
          </SmartLink>

          {post.summary && (
            <p className='mt-3 text-zinc-600 dark:text-zinc-400 text-[15px] leading-7'>
              {post.summary}
            </p>
          )}

          <div className='mt-5 flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-zinc-100 dark:border-zinc-800/80'>
            <div className='flex items-center flex-wrap gap-2'>
              {siteConfig('MEDIUM_POST_LIST_TAG', null, CONFIG) &&
                post?.tagItems?.map(tag => (
                  <TagItemMini key={tag.name} tag={tag} />
                ))}
            </div>
            <SmartLink
              href={post?.href}
              className='text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors'>
              Read essay →
            </SmartLink>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      key={post.id}
      className='group flex flex-col rounded-2xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:-translate-y-0.5 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md transition-all duration-200'>
      {cover && (
        <SmartLink href={post?.href} className='block overflow-hidden border-b border-zinc-200/70 dark:border-zinc-800'>
          <img
            src={cover}
            alt={post.title}
            className='w-full aspect-[16/8.4] object-cover group-hover:scale-[1.02] transition-transform duration-300'
          />
        </SmartLink>
      )}
      <div className='p-5 sm:p-6 flex flex-col flex-1'>
        <div className='flex items-center flex-wrap gap-2 text-xs mb-2.5'>
          <time className='text-zinc-500 dark:text-zinc-400 font-medium'>
            {post.date?.start_date}
          </time>
          {siteConfig('MEDIUM_POST_LIST_CATEGORY', null, CONFIG) && post.category && (
            <>
              <span className='text-zinc-300 dark:text-zinc-700'>·</span>
              <CategoryItem category={post.category} />
            </>
          )}
        </div>

        <SmartLink href={post?.href} className='block'>
          <h2 className='text-lg sm:text-[19px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug'>
            {post.title}
          </h2>
        </SmartLink>

        {post.summary && (
          <p className='mt-2.5 text-zinc-600 dark:text-zinc-400 text-sm leading-6 flex-1'>
            {post.summary}
          </p>
        )}

        <div className='mt-4 pt-3.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2'>
          <div className='flex items-center flex-wrap gap-1.5'>
            {siteConfig('MEDIUM_POST_LIST_TAG', null, CONFIG) &&
              post?.tagItems?.map(tag => (
                <TagItemMini key={tag.name} tag={tag} />
              ))}
          </div>
          <SmartLink
            href={post?.href}
            className='text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 whitespace-nowrap transition-colors'>
            Read →
          </SmartLink>
        </div>
      </div>
    </article>
  )
}

export default BlogPostCard
