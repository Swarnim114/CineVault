import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMovieDetails, getTVDetails, getTVSeason, img } from '../api/tmdb'
import { movieEmbed, tvEmbed } from '../api/player'
import Row from '../components/Row'
import './Watch.css'

const SERVERS = ['lamda', 'primesrc', 'sigma', 'alfa', 'beta', 'gama', 'catflix', 'hexa', 'delta']

export default function Watch() {
  const { type, id } = useParams()
  const navigate = useNavigate()

  const [details, setDetails] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // TV specific
  const [season, setSeason] = useState(1)
  const [episode, setEpisode] = useState(1)
  const [seasonData, setSeasonData] = useState(null)
  const [seasonLoading, setSeasonLoading] = useState(false)
  const [tab, setTab] = useState('episodes') // episodes | similar | cast

  // Player
  const [server, setServer] = useState(null)
  const [playerReady, setPlayerReady] = useState(false)

  // Load main details
  useEffect(() => {
    setLoading(true)
    setError(null)
    setPlayerReady(false)
    const fn = type === 'movie' ? getMovieDetails : getTVDetails
    fn(id)
      .then(d => {
        setDetails(d)
        setLoading(false)
        // Set initial season/ep from TV details
        if (type === 'tv') {
          setSeason(1)
          setEpisode(1)
        }
        setTimeout(() => setPlayerReady(true), 300)
      })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [type, id])

  // Load season episodes
  useEffect(() => {
    if (type !== 'tv' || !id) return
    setSeasonLoading(true)
    getTVSeason(id, season)
      .then(d => { setSeasonData(d); setSeasonLoading(false) })
      .catch(() => setSeasonLoading(false))
  }, [type, id, season])

  const embedUrl = useCallback(() => {
    const opts = server ? { server } : {}
    if (type === 'movie') return movieEmbed(id, opts)
    if (type === 'tv') return tvEmbed(id, season, episode, opts)
    return movieEmbed(id, opts)
  }, [type, id, season, episode, server])

  if (loading) return (
    <div className="watch-loading">
      <div className="spinner" />
      <p>Loading…</p>
    </div>
  )

  if (error || !details) return (
    <div className="watch-error">
      <h2>Failed to load</h2>
      <p>{error}</p>
      <button className="btn btn-primary" onClick={() => navigate(-1)}>← Go Back</button>
    </div>
  )

  const title = details.title || details.name
  const backdrop = img(details.backdrop_path, 'original')
  const poster = img(details.poster_path, 'w342')
  const year = (details.release_date || details.first_air_date || '').slice(0, 4)
  const rating = details.vote_average?.toFixed(1)
  const runtime = details.runtime ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m` : null
  const seasons = details.seasons?.filter(s => s.season_number > 0) || []
  const episodes = seasonData?.episodes || []
  const similar = details.similar?.results?.slice(0, 20) || []
  const cast = details.credits?.cast?.slice(0, 20) || []
  const genres = details.genres || []

  return (
    <div className="watch">
      {/* Player Section */}
      <div className="watch__player-wrap">
        {/* Backdrop tint */}
        {backdrop && (
          <div className="watch__backdrop">
            <img src={backdrop} alt="" />
            <div className="watch__backdrop-overlay" />
          </div>
        )}

        <div className="watch__player-container">
          {playerReady && (
            <div className="watch__iframe-wrap">
              <iframe
                key={`${type}-${id}-${season}-${episode}-${server}`}
                src={embedUrl()}
                frameBorder="0"
                scrolling="no"
                allowFullScreen
                className="watch__iframe"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                title={`Watch ${title}`}
              />
            </div>
          )}

          {/* Server Selector */}
          <div className="watch__controls">
            <div className="watch__servers">
              <span className="watch__controls-label">Server:</span>
              <div className="watch__server-list">
                <button
                  className={`watch__server-btn ${!server ? 'active' : ''}`}
                  onClick={() => setServer(null)}
                >Auto</button>
                {SERVERS.map(s => (
                  <button
                    key={s}
                    className={`watch__server-btn ${server === s ? 'active' : ''}`}
                    onClick={() => setServer(s)}
                  >{s}</button>
                ))}
              </div>
            </div>

            {type === 'tv' && (
              <div className="watch__ep-nav">
                <button
                  className="btn btn-ghost"
                  disabled={episode === 1 && season === 1}
                  onClick={() => {
                    if (episode > 1) setEpisode(e => e - 1)
                    else if (season > 1) { setSeason(s => s - 1); setEpisode(99) }
                  }}
                >← Prev</button>
                <span className="watch__ep-label">S{season}E{episode}</span>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    if (episode < (episodes.length || 99)) setEpisode(e => e + 1)
                    else { setSeason(s => s + 1); setEpisode(1) }
                  }}
                >Next →</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="watch__info container">
        <div className="watch__info-grid">
          {/* Left: poster */}
          <div className="watch__poster">
            {poster && <img src={poster} alt={title} />}
          </div>

          {/* Right: details */}
          <div className="watch__details">
            <div className="watch__meta-row">
              {genres.slice(0, 3).map(g => (
                <span key={g.id} className="badge badge-accent">{g.name}</span>
              ))}
            </div>
            <h1 className="watch__title">{title}</h1>
            <div className="watch__stats">
              {rating && (
                <span className="watch__stat">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="var(--gold)" style={{flexShrink:0}}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  {rating}
                </span>
              )}
              {year && (
                <span className="watch__stat">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{flexShrink:0}}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  {year}
                </span>
              )}
              {runtime && (
                <span className="watch__stat">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{flexShrink:0}}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  {runtime}
                </span>
              )}
              {type === 'tv' && details.number_of_seasons && (
                <span className="watch__stat">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{flexShrink:0}}><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M17 2l-5 5-5-5"/></svg>
                  {details.number_of_seasons} Season{details.number_of_seasons > 1 ? 's' : ''}
                </span>
              )}
            </div>
            <p className="watch__overview">{details.overview}</p>

            {/* Cast preview */}
            {cast.length > 0 && (
              <div className="watch__cast-preview">
                <span className="watch__info-label">Starring: </span>
                <span className="watch__cast-names">
                  {cast.slice(0, 5).map(c => c.name).join(', ')}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* TV: Season/Episode Picker */}
        {type === 'tv' && (
          <div className="watch__tv-section">
            {/* Tabs */}
            <div className="pill-tabs" style={{ marginBottom: '24px' }}>
              {['episodes', 'cast', 'similar'].map(t => (
                <button
                  key={t}
                  className={`pill-tab ${tab === t ? 'active' : ''}`}
                  onClick={() => setTab(t)}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            {tab === 'episodes' && (
              <>
                {/* Season selector */}
                <div className="watch__seasons">
                  {seasons.map(s => (
                    <button
                      key={s.season_number}
                      className={`watch__season-btn ${season === s.season_number ? 'active' : ''}`}
                      onClick={() => { setSeason(s.season_number); setEpisode(1) }}
                    >
                      S{s.season_number}
                    </button>
                  ))}
                </div>

                {/* Episode grid */}
                <div className="watch__episodes">
                  {seasonLoading
                    ? Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="ep-card skeleton" style={{ height: '80px' }} />
                      ))
                    : episodes.map(ep => (
                        <div
                          key={ep.episode_number}
                          className={`ep-card ${episode === ep.episode_number ? 'active' : ''}`}
                          onClick={() => setEpisode(ep.episode_number)}
                        >
                          {ep.still_path && (
                            <img
                              src={img(ep.still_path, 'w185')}
                              alt={ep.name}
                              className="ep-card__img"
                            />
                          )}
                          <div className="ep-card__info">
                            <span className="ep-card__num">E{ep.episode_number}</span>
                            <p className="ep-card__name">{ep.name}</p>
                            {ep.runtime && <span className="ep-card__dur">{ep.runtime}m</span>}
                          </div>
                        </div>
                      ))
                  }
                </div>
              </>
            )}

            {tab === 'cast' && (
              <div className="watch__cast-grid">
                {cast.map(c => (
                  <div key={c.id} className="cast-card">
                    {c.profile_path
                      ? <img src={img(c.profile_path, 'w185')} alt={c.name} className="cast-card__img" />
                      : <div className="cast-card__fallback">{c.name?.charAt(0)}</div>
                    }
                    <p className="cast-card__name">{c.name}</p>
                    <p className="cast-card__char">{c.character}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'similar' && (
              <div className="watch__similar-row">
                <Row items={similar} mediaType={type} />
              </div>
            )}
          </div>
        )}

        {/* Movie: similar + cast tabs */}
        {type === 'movie' && (
          <div className="watch__tv-section">
            <div className="pill-tabs" style={{ marginBottom: '24px' }}>
              {['cast', 'similar'].map(t => (
                <button
                  key={t}
                  className={`pill-tab ${tab === t ? 'active' : ''}`}
                  onClick={() => setTab(t)}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            {tab === 'cast' && (
              <div className="watch__cast-grid">
                {cast.map(c => (
                  <div key={c.id} className="cast-card">
                    {c.profile_path
                      ? <img src={img(c.profile_path, 'w185')} alt={c.name} className="cast-card__img" />
                      : <div className="cast-card__fallback">{c.name?.charAt(0)}</div>
                    }
                    <p className="cast-card__name">{c.name}</p>
                    <p className="cast-card__char">{c.character}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === 'similar' && similar.length > 0 && (
              <Row items={similar} mediaType="movie" />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
