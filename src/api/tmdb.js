// TMDB API - set your key in .env as VITE_TMDB_KEY
const TMDB_API_KEY = import.meta.env.VITE_TMDB_KEY || ''
const BASE_URL = 'https://api.themoviedb.org/3'
export const IMAGE_BASE = 'https://image.tmdb.org/t/p'

export const img = (path, size = 'w500') =>
  path ? `${IMAGE_BASE}/${size}${path}` : null

const get = async (endpoint, params = {}) => {
  const url = new URL(`${BASE_URL}${endpoint}`)
  url.searchParams.set('api_key', TMDB_API_KEY)
  url.searchParams.set('language', 'en-US')
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`TMDB ${res.status}`)
  return res.json()
}

// Movies
export const getTrending = (media = 'all', time = 'week') =>
  get(`/trending/${media}/${time}`)

export const getPopularMovies = (page = 1) =>
  get('/movie/popular', { page })

export const getTopRatedMovies = (page = 1) =>
  get('/movie/top_rated', { page })

export const getNowPlayingMovies = (page = 1) =>
  get('/movie/now_playing', { page })

export const getUpcomingMovies = (page = 1) =>
  get('/movie/upcoming', { page })

export const getMovieDetails = (id) =>
  get(`/movie/${id}`, { append_to_response: 'videos,credits,similar,external_ids' })

export const getMoviesByGenre = (genreId, page = 1) =>
  get('/discover/movie', { with_genres: genreId, sort_by: 'popularity.desc', page })

// TV Shows
export const getPopularTV = (page = 1) =>
  get('/tv/popular', { page })

export const getTopRatedTV = (page = 1) =>
  get('/tv/top_rated', { page })

export const getOnAirTV = (page = 1) =>
  get('/tv/on_the_air', { page })

export const getTVDetails = (id) =>
  get(`/tv/${id}`, { append_to_response: 'videos,credits,similar,external_ids' })

export const getTVSeason = (id, season) =>
  get(`/tv/${id}/season/${season}`)

// Anime - using TMDB with anime genre (16 = Animation) + keywords
export const getAnime = (page = 1) =>
  get('/discover/tv', {
    with_genres: '16',
    with_keywords: '210024|287501',
    sort_by: 'popularity.desc',
    page,
  })

// Search
export const searchMulti = (query, page = 1) =>
  get('/search/multi', { query, page, include_adult: false })

export const searchMovies = (query, page = 1) =>
  get('/search/movie', { query, page })

export const searchTV = (query, page = 1) =>
  get('/search/tv', { query, page })

// Genres
export const getMovieGenres = () => get('/genre/movie/list')
export const getTVGenres = () => get('/genre/tv/list')

// Person
export const getPersonDetails = (id) =>
  get(`/person/${id}`, { append_to_response: 'combined_credits' })
