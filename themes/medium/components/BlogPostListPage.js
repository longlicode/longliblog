import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { isAboutPost } from '../lib/postCovers'
import BlogPostCard from './BlogPostCard'
import BlogPostListEmpty from './BlogPostListEmpty'
import PaginationSimple from './PaginationSimple'

const BlogPostListPage = ({ page = 1, posts = [], postCount, isHome = false }) => {
  const { NOTION_CONFIG } = useGlobal()
  const POSTS_PER_PAGE = siteConfig('POSTS_PER_PAGE', null, NOTION_CONFIG) || 12
  const visiblePosts = isHome ? (posts || []).filter(p => !isAboutPost(p)) : (posts || [])
  const totalPage = Math.ceil((isHome ? visiblePosts.length : postCount) / POSTS_PER_PAGE)

  if (!visiblePosts || visiblePosts.length === 0) {
    return <BlogPostListEmpty />
  }

  const showFeatured = isHome && Number(page) === 1 && visiblePosts.length > 0
  const featuredPost = showFeatured ? visiblePosts[0] : null
  const restPosts = showFeatured ? visiblePosts.slice(1) : visiblePosts

  return (
    <div className='w-full'>
      <div id='posts-wrapper' className='space-y-8'>
        {featuredPost && <BlogPostCard post={featuredPost} featured={true} />}
        {restPosts.length > 0 && (
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {restPosts.map(post => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
      {totalPage > 1 && <PaginationSimple page={page} totalPage={totalPage} />}
    </div>
  )
}

export default BlogPostListPage
