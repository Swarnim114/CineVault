import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Movies from './pages/Movies'
import TVShows from './pages/TVShows'
import Anime from './pages/Anime'
import Watch from './pages/Watch'
import Search from './pages/Search'
import SetupBanner from './components/SetupBanner'
import { SearchProvider } from './context/SearchContext'

const HAS_KEY = Boolean(import.meta.env.VITE_TMDB_KEY)

export default function App() {
  if (!HAS_KEY) return <SetupBanner />

  return (
    <SearchProvider>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tv" element={<TVShows />} />
          <Route path="/anime" element={<Anime />} />
          <Route path="/watch/:type/:id" element={<Watch />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </div>
    </SearchProvider>
  )
}
