import NotionIcon from '@/components/NotionIcon'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import CategoryItem from './CategoryItem'
import TagItemMini from './TagItemMini'

const BlogPostCard = ({ post }) => {
  return (
    <article
      key={post.id}
      className='py-8 border-b border-slate-100 dark:border-slate-800 last:border-b-0'>
      <div className='flex items-center flex-wrap gap-2.5 text-xs text-slate-500 dark:text-slate-400 mb-2.5'>
        <time className='font-medium text-slate-500 dark:text-slate-400'>
          {post.date?.start_date}
        </time>
        {siteConfig('MEDIUM_POST_LIST_CATEGORY', null, CONFIG) && post.category && (
          <>
            <span className='text-slate-300 dark:text-slate-700'>·</span>
            <CategoryItem category={post.category} />
          </>
        )}
      </div>

      <SmartLink
        href={post?.href}
        passHref
        className='group block'>
        <h2 className='text-xl md:text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug'>
          {siteConfig('POST_TITLE_ICON') && <NotionIcon icon={post.pageIcon} />}
          {post.title}
        </h2>
      </SmartLink>

      {post.summary && (
        <p className='mt-3 text-slate-600 dark:text-slate-400 text-[15px] leading-7'>
          {post.summary}
        </p>
      )}

      <div className='mt-4 flex items-center justify-between flex-wrap gap-3'>
        <div className='flex items-center flex-wrap gap-1.5'>
          {siteConfig('MEDIUM_POST_LIST_TAG', null, CONFIG) &&
            post?.tagItems?.map(tag => (
              <TagItemMini key={tag.name} tag={tag} />
            ))}
        </div>
        <SmartLink
          href={post?.href}
          className='text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors'>
          Read article →
        </SmartLink>
      </div>
    </article>
  )
}

export default BlogPostCard
