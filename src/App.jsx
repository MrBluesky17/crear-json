import { useState, useMemo } from 'react'
import './App.css'
import movies from './data/movies.json'
import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const [selectedYear, setSelectedYear] = useState('')

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchTitle = movie.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
      const matchGenre = !selectedGenre || movie.genre.includes(selectedGenre)
      const matchYear = !selectedYear || movie.year === Number(selectedYear)
      return matchTitle && matchGenre && matchYear
    })
  }, [searchTerm, selectedGenre, selectedYear])

  return (
    <div className="app">
      <header className="app-header bg-dark text-white text-center py-4 mb-4">
        <h1 className="mb-0">Movie Search</h1>
        <p className="text-light mt-1 mb-0">Discover the best films since 2000</p>
      </header>
      <main className="container pb-4">
        <SearchBar
          searchTerm={searchTerm}
          selectedGenre={selectedGenre}
          selectedYear={selectedYear}
          onSearchChange={setSearchTerm}
          onGenreChange={setSelectedGenre}
          onYearChange={setSelectedYear}
        />
        <MovieList movies={filteredMovies} />
      </main>
    </div>
  )
}

export default App
