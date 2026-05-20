import { useState, useEffect } from 'react'
import Row from '../components/Row'
import { getAnime } from '../api/tmdb'
import './BrowsePage.css'

export default function Anime() {
  const [items, setItems] = useState([])
  const [page2, setPage2] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getAnime(1), getAnime(2)])
      .then(([r1, r2]) => {
        setItems(r1.results || [])
        setPage2(r2.results || [])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="browse-page">
      <div className="browse-page__header container">
        <h1 className="browse-page__title">Anime</h1>
        <p className="browse-page__sub">Watch anime in sub or dub — powered by AniList</p>
      </div>

      <Row title="Popular Anime" items={items} mediaType="tv" loading={loading} />
      <Row title="More to Explore" items={page2} mediaType="tv" loading={loading} />
    </div>
  )
}
