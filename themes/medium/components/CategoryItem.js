import SmartLink from '@/components/SmartLink'

export default function CategoryItem({ selected, category, categoryCount }) {
  if (!category) return null
  return (
    <SmartLink
      href={`/category/${encodeURIComponent(category)}`}
      passHref
      className={
        'inline-flex items-center text-xs font-medium transition-colors whitespace-nowrap ' +
        (selected
          ? 'px-2.5 py-0.5 rounded-full bg-indigo-600 text-white'
          : 'text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300')
      }>
      <span>
        {category}
        {categoryCount ? ` (${categoryCount})` : ''}
      </span>
    </SmartLink>
  )
}
