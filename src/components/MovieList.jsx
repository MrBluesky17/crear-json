import { Row, Col } from 'reactstrap'
import MovieCard from './MovieCard'

function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <p className="text-center text-muted my-5">
        No movies found. Try a different search.
      </p>
    )
  }

  return (
    <Row>
      {movies.map((movie) => (
        <Col key={movie.id} xs="12" sm="6" md="4" lg="3" className="mb-4">
          <MovieCard movie={movie} />
        </Col>
      ))}
    </Row>
  )
}

export default MovieList
