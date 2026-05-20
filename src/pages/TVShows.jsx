import { useState, useEffect } from 'react'
import Row from '../components/Row'
import { getPopularTV, getTopRatedTV, getOnAirTV } from '../api/tmdb'
import './BrowsePage.css'

export default function TVShows() {
  const [popular, setPopular] = useState([])
  const [topRated, setTopRated] = useState([])
  const [onAir, setOnAir] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getPopularTV(), getTopRatedTV(), getOnAirTV()])
      .then(([p, tr, oa]) => {
        setPopular(p.results || [])
        setTopRated(tr.results || [])
        setOnAir(oa.results || [])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="browse-page">
      <div className="browse-page__header container">
        <h1 className="browse-page__title">TV Shows</h1>
        <p className="browse-page__sub">Binge your favorite series in HD</p>
      </div>

      <Row title="Popular" items={popular} mediaType="tv" loading={loading} />
      <Row title="Top Rated" items={topRated} mediaType="tv" loading={loading} />
      <Row title="Currently Airing" items={onAir} mediaType="tv" loading={loading} />
    </div>
  )
}
