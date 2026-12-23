import Comment from '@/components/Comment'
import replaceSearchResult from '@/components/Mark'
import NotionPage from '@/components/NotionPage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { isBrowser } from '@/lib/utils'
import { useRouter } from 'next/router'
import { createContext, useContext, useEffect, useState } from 'react'
import ArticleAround from './components/ArticleAround'
import ArticleInfo from './components/ArticleInfo'
import { ArticleLock } from './components/ArticleLock'
import BlogArchiveItem from './components/BlogArchiveItem'
import BlogPostBar from './components/BlogPostBar'
import BlogPostListPage from './components/BlogPostListPage'
import BlogPostListScroll from './components/BlogPostListScroll'
import CategoryGroup from './components/CategoryGroup'
import CategoryItem from './components/CategoryItem'
import Footer from './components/Footer'
import SearchInput from './components/SearchInput'
import TagGroups from './components/TagGroups'
import TagItemMini from './components/TagItemMini'
import TopNavBar from './components/TopNavBar'
import CONFIG from './config'
import { Style } from './style'

const ThemeGlobalMedium = createContext()
export const useMediumGlobal = () => useContext(ThemeGlobalMedium)

/**
 * Centered single-column editorial layout (no right sidebar, no floating widgets)
 */
const LayoutBase = props => {
  const { children } = props
  const [tocVisible, changeTocVisible] = useState(false)
  const slotTop = <BlogPostBar {...props} />

  return (
    <ThemeGlobalMedium.Provider value={{ tocVisible, changeTocVisible }}>
      <Style />
      <div
        id='theme-medium'
        className='min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 scroll-smooth'>
        <TopNavBar {...props} />

        <main id='wrapper' className='flex-1 w-full'>
          <div
            id='container-inner'
            className='max-w-[840px] mx-auto px-5 sm:px-8 w-full'>
            {slotTop}
            {children}
          </div>
        </main>

        <Footer />
      </div>
    </ThemeGlobalMedium.Provider>
  )
}

/**
 * Home — Bold Hero with subtle atmospheric mesh/grid + Writing section
 */
const LayoutIndex = props => {
  return (
    <>
      <section className='relative pt-14 pb-12 sm:pt-20 sm:pb-16'>
        <div
          aria-hidden='true'
          className='hero-backdrop pointer-events-none absolute -inset-x-5 sm:-inset-x-12 -top-4 bottom-0 -z-0 rounded-3xl'
        />
        <div className='relative z-10'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-300 border border-zinc-200/90 dark:border-zinc-800 shadow-sm mb-6'>
            <span className='relative flex h-2 w-2'>
              <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75' />
              <span className='relative inline-flex rounded-full h-2 w-2 bg-emerald-500' />
            </span>
            <span>Currently: MSc AI @ DMU Dubai · Building AI agents</span>
          </div>

          <h1 className='text-4xl sm:text-[50px] font-bold tracking-[-0.035em] text-zinc-950 dark:text-white leading-[1.08]'>
            Engineering reliable systems{' '}
            <span className='text-zinc-400 dark:text-zinc-500'>&amp;</span>{' '}
            <span className='bg-gradient-to-r from-indigo-600 to-sky-500 dark:from-indigo-400 dark:to-sky-400 bg-clip-text text-transparent'>
              practical AI.
            </span>
          </h1>

          <p className='mt-5 text-base sm:text-[18px] text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl'>
            I&apos;m <span className='font-medium text-zinc-900 dark:text-zinc-100'>Long Li</span>, a test development engineer in Abu Dhabi. I build automated testing frameworks, AI agent workflows, and focused web tools — applying QA rigor to LLM evaluation.
          </p>

          <div className='mt-8 flex flex-wrap items-center gap-3'>
            <SmartLink
              href='/projects'
              className='inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-medium bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 shadow-sm transition-colors'>
              View Projects →
            </SmartLink>
            <SmartLink
              href='/about'
              className='inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-medium bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition-colors'>
              About Me
            </SmartLink>
            <a
              href='https://github.com/longlicode'
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors'>
              <i className='fab fa-github text-base' />
              <span>GitHub ↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className='pt-4 pb-6'>
        <div className='flex items-baseline justify-between mb-6'>
          <h2 className='text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400'>
            Writing
          </h2>
          <SmartLink
            href='/archive'
            className='text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors'>
            All posts →
          </SmartLink>
        </div>
        <BlogPostListPage {...props} isHome={true} />
      </section>
    </>
  )
}

const LayoutPostList = props => {
  return (
    <div className='py-8'>
      {siteConfig('POST_LIST_STYLE') === 'page' ? (
        <BlogPostListPage {...props} />
      ) : (
        <BlogPostListScroll {...props} />
      )}
    </div>
  )
}

const LayoutSlug = props => {
  const { post, prev, next, lock, validPassword } = props
  const router = useRouter()
  const waiting404 = siteConfig('POST_WAITING_TIME_FOR_404') * 1000

  useEffect(() => {
    if (!post) {
      setTimeout(() => {
        if (isBrowser) {
          const article = document.querySelector('#article-wrapper #notion-article')
          if (!article) {
            router.push('/404')
          }
        }
      }, waiting404)
    }
  }, [post])

  return (
    <div className='max-w-[740px] mx-auto'>
      {lock && <ArticleLock validPassword={validPassword} />}

      {!lock && post && (
        <div>
          <ArticleInfo {...props} />

          <article id='article-wrapper' className='w-full'>
            {post && <NotionPage post={post} />}
          </article>

          <section className='mt-12 pt-8 border-t border-zinc-200/70 dark:border-zinc-800'>
            <div className='flex items-center justify-between flex-wrap gap-3 mb-8'>
              {siteConfig('MEDIUM_POST_DETAIL_CATEGORY', null, CONFIG) &&
                post?.category && <CategoryItem category={post?.category} />}
              <div className='flex items-center flex-wrap gap-2'>
                {siteConfig('MEDIUM_POST_DETAIL_TAG', null, CONFIG) &&
                  post?.tagItems?.map(tag => (
                    <TagItemMini key={tag.name} tag={tag} />
                  ))}
              </div>
            </div>
            {post?.type === 'Post' && <ArticleAround prev={prev} next={next} />}
            <Comment frontMatter={post} />
          </section>
        </div>
      )}
    </div>
  )
}

const LayoutSearch = props => {
  const { locale } = useGlobal()
  const { keyword } = props
  const router = useRouter()
  const currentSearch = keyword || router?.query?.s

  useEffect(() => {
    if (isBrowser && keyword) {
      replaceSearchResult({
        doms: document.getElementById('posts-wrapper'),
        search: keyword,
        target: {
          element: 'span',
          className: 'text-indigo-600 dark:text-indigo-400 underline'
        }
      })
    }
  }, [keyword])

  return (
    <div className='py-10'>
      <h1 className='text-2xl font-bold tracking-tight text-zinc-950 dark:text-white mb-5'>
        {locale.NAV.SEARCH}
      </h1>
      <SearchInput currentSearch={currentSearch} {...props} />
      {!currentSearch && (
        <div className='mt-8 space-y-6'>
          <TagGroups {...props} />
          <CategoryGroup {...props} />
        </div>
      )}
      {currentSearch && (
        <div className='mt-8'>
          <BlogPostListPage {...props} />
        </div>
      )}
    </div>
  )
}

const LayoutArchive = props => {
  const { archivePosts } = props
  return (
    <div className='py-10'>
      <h1 className='text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mb-8'>
        Archive
      </h1>
      {Object.keys(archivePosts || {}).map(archiveTitle => (
        <BlogArchiveItem
          key={archiveTitle}
          archiveTitle={archiveTitle}
          archivePosts={archivePosts}
        />
      ))}
    </div>
  )
}

const Layout404 = () => {
  return (
    <div className='py-28 text-center'>
      <p className='text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400'>
        404
      </p>
      <h1 className='mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white'>
        Page not found
      </h1>
      <p className='mt-3 text-zinc-600 dark:text-zinc-400 max-w-md mx-auto'>
        The page you are looking for does not exist or has been moved.
      </p>
      <div className='mt-8'>
        <SmartLink
          href='/'
          className='inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-medium bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors'>
          ← Back to home
        </SmartLink>
      </div>
    </div>
  )
}

const LayoutCategoryIndex = props => {
  const { categoryOptions } = props
  return (
    <div className='py-10'>
      <h1 className='text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mb-6'>
        Categories
      </h1>
      <div className='flex flex-wrap gap-3'>
        {categoryOptions?.map(category => (
          <SmartLink
            key={category.name}
            href={`/category/${encodeURIComponent(category.name)}`}
            className='px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors'>
            {category.name} ({category.count})
          </SmartLink>
        ))}
      </div>
    </div>
  )
}

const LayoutTagIndex = props => {
  const { tagOptions } = props
  return (
    <div className='py-10'>
      <h1 className='text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mb-6'>
        Tags
      </h1>
      <div className='flex flex-wrap gap-2.5'>
        {tagOptions?.map(tag => (
          <TagItemMini key={tag.name} tag={tag} />
        ))}
      </div>
    </div>
  )
}

export {
  Layout404,
  LayoutArchive,
  LayoutBase,
  LayoutCategoryIndex,
  LayoutIndex,
  LayoutPostList,
  LayoutSearch,
  LayoutSlug,
  LayoutTagIndex,
  CONFIG as THEME_CONFIG
}
