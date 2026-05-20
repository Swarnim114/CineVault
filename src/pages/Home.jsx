import { useState, useEffect } from 'react'
import Hero from '../components/Hero'
import Row from '../components/Row'
import {
  getTrending,
  getPopularMovies,
  getTopRatedMovies,
  getPopularTV,
  getAnime,
  getNowPlayingMovies,
} from '../api/tmdb'
import './Home.css'

export default function Home() {
  const [trending, setTrending] = useState([])
  const [popular, setPopular] = useState([])
  const [topRated, setTopRated] = useState([])
  const [tv, setTV] = useState([])
  const [anime, setAnime] = useState([])
  const [nowPlaying, setNowPlaying] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [t, p, tr, tv_, a, np] = await Promise.all([
          getTrending('all', 'week'),
          getPopularMovies(),
          getTopRatedMovies(),
          getPopularTV(),
          getAnime(),
          getNowPlayingMovies(),
        ])
        setTrending(t.results || [])
        setPopular(p.results || [])
        setTopRated(tr.results || [])
        setTV(tv_.results || [])
        setAnime(a.results || [])
        setNowPlaying(np.results || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="home">
      <Hero items={trending.filter(i => i.backdrop_path).slice(0, 6)} />

      <div className="home__rows">
        <Row
          title="Trending This Week"
          items={trending}
          loading={loading}
          seeMorePath="/movies"
        />
        <Row
          title="Now Playing"
          items={nowPlaying}
          mediaType="movie"
          loading={loading}
          seeMorePath="/movies"
        />
        <Row
          title="Popular Movies"
          items={popular}
          mediaType="movie"
          loading={loading}
          seeMorePath="/movies"
        />
        <Row
          title="Top Rated"
          items={topRated}
          mediaType="movie"
          loading={loading}
          seeMorePath="/movies"
        />
        <Row
          title="Popular TV Shows"
          items={tv}
          mediaType="tv"
          loading={loading}
          seeMorePath="/tv"
        />
        <Row
          title="Anime"
          items={anime}
          mediaType="tv"
          loading={loading}
          seeMorePath="/anime"
        />
      </div>
    </div>
  )
}
