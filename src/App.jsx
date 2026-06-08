import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CardAnime from './components/CardAnime'

function App() {
  const [animeList, setAnimeList] = useState([])
  const [loading, setLoading] = useState(true)
  const [showList, setShowList] = useState(false)

  useEffect(() => {
    fetch('https://api.jikan.moe/v4/top/anime?limit=16')
      .then(res => res.json())
      .then(data => {
        setAnimeList(data.data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-blue-950">
      <Navbar title="AnimeKu 🎌" />

      <HeroSection
        title="Discover Top Anime"
        subtitle="Temukan anime terbaik pilihan komunitas, dari semua genre dan era."
        onExplore={() => setShowList(true)}
      />

      {showList && (
        <section className="px-8 py-12">
          <h2 className="text-white text-2xl font-bold mb-6 text-center">🏆 Top Anime</h2>

          {loading ? (
            <p className="text-center text-blue-300/60">Loading...</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {animeList.map(anime => (
                <CardAnime
                  key={anime.mal_id}
                  title={anime.title}
                  image={anime.images.jpg.image_url}
                  score={anime.score}
                  episodes={anime.episodes ?? '?'}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  )
}

export default App