import SmartLink from '@/components/SmartLink'

const TagItemMini = ({ tag, selected = false }) => {
  const name = tag?.name === 'tools' ? 'Tools' : tag?.name
  return (
    <SmartLink
      key={name}
      href={selected ? '/' : `/tag/${encodeURIComponent(tag.name)}`}
      passHref
      className={`cursor-pointer inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors ${
        selected
          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
          : 'bg-zinc-100 text-zinc-700 border border-zinc-200/80 hover:bg-zinc-200/70 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800'
      }`}>
      <span>{name}{tag.count ? ` (${tag.count})` : ''}</span>
    </SmartLink>
  )
}

export default TagItemMini
