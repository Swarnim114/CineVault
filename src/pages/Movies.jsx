import { useState, useEffect } from 'react'
import Row from '../components/Row'
import {
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  getMoviesByGenre,
} from '../api/tmdb'
import './BrowsePage.css'

const GENRES = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 27, name: 'Horror' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' },
  { id: 16, name: 'Animation' },
]

export default function Movies() {
  const [popular, setPopular] = useState([])
  const [topRated, setTopRated] = useState([])
  const [nowPlaying, setNowPlaying] = useState([])
  const [upcoming, setUpcoming] = useState([])
  const [genre, setGenre] = useState(null)
  const [genreItems, setGenreItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [p, tr, np, u] = await Promise.all([
          getPopularMovies(),
          getTopRatedMovies(),
          getNowPlayingMovies(),
          getUpcomingMovies(),
        ])
        setPopular(p.results || [])
        setTopRated(tr.results || [])
        setNowPlaying(np.results || [])
        setUpcoming(u.results || [])
      } catch (e) { console.error(e) }
      finally { setLoading(false) }
    }
    load()
  }, [])

  useEffect(() => {
    if (!genre) { setGenreItems([]); return }
    getMoviesByGenre(genre).then(r => setGenreItems(r.results || []))
  }, [genre])

  return (
    <div className="browse-page">
      <div className="browse-page__header container">
        <h1 className="browse-page__title">Movies</h1>
        <p className="browse-page__sub">Explore our vast collection of movies</p>

        <div className="browse-page__genres">
          <button
            className={`tag ${!genre ? 'active' : ''}`}
            onClick={() => setGenre(null)}
          >All</button>
          {GENRES.map(g => (
            <button
              key={g.id}
              className={`tag ${genre === g.id ? 'active' : ''}`}
              onClick={() => setGenre(g.id)}
            >{g.name}</button>
          ))}
        </div>
      </div>

      {genre && genreItems.length > 0 && (
        <Row
          title={`${GENRES.find(g => g.id === genre)?.name} Movies`}
          items={genreItems}
          mediaType="movie"
        />
      )}

      <Row title="Popular Movies" items={popular} mediaType="movie" loading={loading} />
      <Row title="Now Playing" items={nowPlaying} mediaType="movie" loading={loading} />
      <Row title="Top Rated" items={topRated} mediaType="movie" loading={loading} />
      <Row title="Upcoming" items={upcoming} mediaType="movie" loading={loading} />
    </div>
  )
}
