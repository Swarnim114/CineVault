import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { img } from '../api/tmdb'
import './Hero.css'

export default function Hero({ items = [] }) {
  const navigate = useNavigate()
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const go = useCallback((idx) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent(idx)
      setAnimating(false)
    }, 400)
  }, [animating])

  useEffect(() => {
    if (!items.length) return
    const t = setInterval(() => {
      go((current + 1) % Math.min(items.length, 5))
    }, 6000)
    return () => clearInterval(t)
  }, [current, items.length, go])

  if (!items.length) return <div className="hero hero--skeleton"><div className="skeleton" style={{ height: '100%' }} /></div>

  const item = items[Math.min(current, items.length - 1)]
  const title = item.title || item.name || 'Unknown'
  const year = (item.release_date || item.first_air_date || '').slice(0, 4)
  const mediaType = item.media_type || (item.title ? 'movie' : 'tv')
  const backdrop = img(item.backdrop_path, 'original')
  const rating = item.vote_average?.toFixed(1)
  const overview = item.overview?.slice(0, 200) + (item.overview?.length > 200 ? '…' : '')

  return (
    <section className="hero">
      {/* Background */}
      <div className={`hero__bg ${animating ? 'hero__bg--fade' : ''}`}>
        {backdrop && <img src={backdrop} alt={title} className="hero__backdrop" />}
        <div className="hero__bg-overlay" />
      </div>

      {/* Content */}
      <div className={`hero__content container ${animating ? 'hero__content--fade' : ''}`}>
        <div className="hero__meta">
          <span className="badge badge-accent">{mediaType === 'movie' ? 'Movie' : 'Series'}</span>
          {rating && <span className="badge badge-gold">{rating} / 10</span>}
          {year && <span className="badge badge-surface">{year}</span>}
        </div>

        <h1 className="hero__title">{title}</h1>
        <p className="hero__overview">{overview}</p>

        <div className="hero__actions">
          <button
            className="btn btn-primary hero__play-btn"
            onClick={() => navigate(`/watch/${mediaType}/${item.id}`)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            Play Now
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate(`/watch/${mediaType}/${item.id}`)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            More Info
          </button>
        </div>

        {/* Dots — inside content flow, never overlap buttons */}
        <div className="hero__dots">
          {items.slice(0, 5).map((_, i) => (
            <button
              key={i}
              className={`hero__dot ${i === current ? 'active' : ''}`}
              onClick={() => go(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="hero__progress">
        <div key={current} className="hero__progress-bar" />
      </div>
    </section>
  )
}
