// vidnest.fun embed URL builders
const BASE = 'https://vidnest.fun'

export const movieEmbed = (tmdbId, opts = {}) => {
  const url = new URL(`${BASE}/movie/${tmdbId}`)
  applyOpts(url, opts)
  return url.toString()
}

export const tvEmbed = (tmdbId, season, episode, opts = {}) => {
  const url = new URL(`${BASE}/tv/${tmdbId}/${season}/${episode}`)
  applyOpts(url, opts)
  return url.toString()
}

export const animeEmbed = (anilistId, episode, lang = 'sub', opts = {}) => {
  const url = new URL(`${BASE}/anime/${anilistId}/${episode}/${lang}`)
  applyOpts(url, opts)
  return url.toString()
}

export const animePaheEmbed = (anilistId, episode, lang = 'sub', opts = {}) => {
  const url = new URL(`${BASE}/animepahe/${anilistId}/${episode}/${lang}`)
  applyOpts(url, opts)
  return url.toString()
}

function applyOpts(url, opts) {
  if (opts.startAt) url.searchParams.set('startAt', opts.startAt)
  if (opts.server) url.searchParams.set('server', opts.server)
}
