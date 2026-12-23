const COVER_BY_ID = {
  '43f41bdca0d18194bae9fb671b7d5c4c': '/covers/llm-eval.svg',
  '43f41bdca0d1818e813dc43265bc917e': '/covers/cloud-agents.svg',
  '43f41bdca0d18118919dc568df9e22b9': '/covers/learning-pipeline.svg',
  '2b541bdca0d1800da150fab3fc59708f': '/covers/padel.svg'
}

export const ABOUT_POST_ID = '15841bdca0d18091af1ff00a36939d24'

export function normalizeId(id = '') {
  return String(id).replace(/-/g, '').toLowerCase()
}

export function getPostCover(post) {
  if (!post) return null
  const nid = normalizeId(post.id)
  if (COVER_BY_ID[nid]) return COVER_BY_ID[nid]
  const t = (post.title || '').toLowerCase()
  if (t.includes('evaluating llm')) return '/covers/llm-eval.svg'
  if (t.includes('low-cost cloud server')) return '/covers/cloud-agents.svg'
  if (t.includes('learning pipeline')) return '/covers/learning-pipeline.svg'
  if (t.includes('padel')) return '/covers/padel.svg'
  return null
}

export function isAboutPost(post) {
  return normalizeId(post?.id) === ABOUT_POST_ID
}
