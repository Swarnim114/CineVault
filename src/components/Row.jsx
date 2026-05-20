import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { img } from '../api/tmdb'
import './Row.css'

function MediaCard({ item, mediaType }) {
  const navigate = useNavigate()
  const [imgErr, setImgErr] = useState(false)
  const poster = img(item.poster_path, 'w342')
  const title = item.title || item.name || 'Unknown'
  const rating = item.vote_average?.toFixed(1)
  const year = (item.release_date || item.first_air_date || '').slice(0, 4)
  const type = mediaType || item.media_type || (item.title ? 'movie' : 'tv')

  return (
    <div
      className="media-card"
      onClick={() => navigate(`/watch/${type}/${item.id}`)}
      title={title}
    >
      <div className="media-card__poster">
        {poster && !imgErr
          ? <img src={poster} alt={title} loading="lazy" onError={() => setImgErr(true)} />
          : (
            <div className="media-card__poster-fallback">
              <span>{title.charAt(0)}</span>
            </div>
          )
        }
        <div className="media-card__overlay">
          <button className="media-card__play">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
          {rating && <span className="media-card__rating">{rating}</span>}
        </div>
      </div>
      <div className="media-card__info">
        <p className="media-card__title">{title}</p>
        {year && <span className="media-card__year">{year}</span>}
      </div>
    </div>
  )
}

export default function Row({ title, icon, items = [], mediaType, loading, seeMorePath }) {
  const rowRef = useRef(null)
  const navigate = useNavigate()
  const [dragging, setDragging] = useState(false)
  const dragStart = useRef(null)

  const scroll = (dir) => {
    if (!rowRef.current) return
    const by = rowRef.current.clientWidth * 0.75
    rowRef.current.scrollBy({ left: dir * by, behavior: 'smooth' })
  }

  // Drag to scroll
  const onMouseDown = (e) => {
    dragStart.current = { x: e.pageX, left: rowRef.current.scrollLeft }
    setDragging(false)
    const onMove = (me) => {
      const dx = me.pageX - dragStart.current.x
      if (Math.abs(dx) > 5) setDragging(true)
      rowRef.current.scrollLeft = dragStart.current.left - dx
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      setTimeout(() => setDragging(false), 50)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  return (
    <section className="row">
      <div className="section-header container">
        <h2 className="section-title">
          <span className="accent-bar" />
          {title}
        </h2>
        {seeMorePath && (
          <button
            className="btn btn-ghost"
            style={{ fontSize: '13px', padding: '6px 16px' }}
            onClick={() => navigate(seeMorePath)}
          >
            See all →
          </button>
        )}
      </div>

      <div className="row__track-wrapper">
        <button className="row__arrow row__arrow--left" onClick={() => scroll(-1)} aria-label="Scroll left">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        </button>

        <div
          className={`row__track ${dragging ? 'row__track--dragging' : ''}`}
          ref={rowRef}
          onMouseDown={onMouseDown}
        >
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="media-card media-card--skeleton">
                  <div className="skeleton media-card__poster" />
                  <div style={{ padding: '10px' }}>
                    <div className="skeleton" style={{ height: '14px', borderRadius: '4px', marginBottom: '6px' }} />
                    <div className="skeleton" style={{ height: '12px', borderRadius: '4px', width: '60%' }} />
                  </div>
                </div>
              ))
            : items.map((item) => (
                <MediaCard key={item.id} item={item} mediaType={mediaType} />
              ))
          }
        </div>

        <button className="row__arrow row__arrow--right" onClick={() => scroll(1)} aria-label="Scroll right">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </section>
  )
}
