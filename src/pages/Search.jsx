import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSearch } from '../context/SearchContext'
import { searchMulti } from '../api/tmdb'
import { img } from '../api/tmdb'
import './Search.css'

function ResultCard({ item }) {
  const navigate = useNavigate()
  const type = item.media_type === 'person' ? null : item.media_type || (item.title ? 'movie' : 'tv')
  if (!type) return null

  const poster = img(item.poster_path || item.profile_path, 'w185')
  const title = item.title || item.name
  const year = (item.release_date || item.first_air_date || '').slice(0, 4)
  const rating = item.vote_average?.toFixed(1)

  return (
    <div
      className="result-card fade-in"
      onClick={() => navigate(`/watch/${type}/${item.id}`)}
    >
      <div className="result-card__poster">
        {poster
          ? <img src={poster} alt={title} loading="lazy" />
          : <div className="result-card__fallback">{title?.charAt(0)}</div>
        }
        <div className="result-card__type-badge">
          {type === 'movie' ? '🎬' : '📺'}
        </div>
      </div>
      <div className="result-card__info">
        <p className="result-card__title">{title}</p>
        <div className="result-card__meta">
          {year && <span>{year}</span>}
          {rating && parseFloat(rating) > 0 && <span>⭐ {rating}</span>}
          <span className="result-card__type">{type === 'movie' ? 'Movie' : 'TV'}</span>
        </div>
        {item.overview && (
          <p className="result-card__overview">{item.overview.slice(0, 100)}…</p>
        )}
      </div>
    </div>
  )
}

export default function Search() {
  const { query, setQuery } = useSearch()
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const debounceRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setTotal(0)
      return
    }
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const r = await searchMulti(query)
        const filtered = (r.results || []).filter(i =>
          i.media_type !== 'person' && (i.poster_path || i.backdrop_path)
        )
        setResults(filtered)
        setTotal(r.total_results || 0)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }, 350)
    return () => clearTimeout(debounceRef.current)
  }, [query])

  return (
    <div className="search-page">
      <div className="search-page__header container">
        <div className="search-page__input-wrap">
          <svg className="search-page__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for movies, TV shows, anime…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="search-page__input"
          />
          {query && (
            <button
              className="search-page__clear"
              onClick={() => setQuery('')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
        </div>

        {query && (
          <p className="search-page__count">
            {loading ? 'Searching…' : `${total.toLocaleString()} results for "${query}"`}
          </p>
        )}
      </div>

      <div className="search-page__results container">
        {loading && (
          <div className="search-page__grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="result-card result-card--skeleton">
                <div className="skeleton result-card__poster" />
                <div className="result-card__info">
                  <div className="skeleton" style={{ height: '14px', borderRadius: '4px', marginBottom: '8px' }} />
                  <div className="skeleton" style={{ height: '12px', borderRadius: '4px', width: '50%' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && results.length > 0 && (
          <div className="search-page__grid">
            {results.map(item => (
              <ResultCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {!loading && query && results.length === 0 && (
          <div className="search-page__empty">
            <div className="search-page__empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </div>
            <h2>No results found</h2>
            <p>Try a different search term</p>
          </div>
        )}

        {!query && (
          <div className="search-page__placeholder">
            <div className="search-page__placeholder-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15.5 15.5L19 19"/><circle cx="10" cy="10" r="7"/><path d="M10 7v6M7 10h6"/></svg>
            </div>
            <h2>Search StreamVault</h2>
            <p>Find movies, TV shows, and anime from our library of 200K+ titles</p>
          </div>
        )}
      </div>
    </div>
  )
}
