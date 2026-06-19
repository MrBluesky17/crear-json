import './App.css'
import movies from './data/movies.json'
import MovieList from './components/MovieList'

function App() {
  return (
    <div className="app">
      <header className="app-header bg-dark text-white text-center py-4 mb-4">
        <h1 className="mb-0">Movie Search</h1>
        <p className="text-light mt-1 mb-0">Discover the best films since 2000</p>
      </header>
      <main className="container pb-4">
        <MovieList movies={movies} />
      </main>
    </div>
  )
}

export default App
