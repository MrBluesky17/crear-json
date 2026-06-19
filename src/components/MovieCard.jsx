import {
  Card, CardImg, CardBody, CardTitle, CardText, Badge
} from 'reactstrap'
import { BsStarFill } from 'react-icons/bs'

function MovieCard({ movie }) {
  return (
    <Card className="movie-card h-100 shadow-sm">
      <CardImg
        top
        src={movie.image}
        alt={movie.title}
        className="movie-img"
      />
      <CardBody className="d-flex flex-column">
        <CardTitle tag="h5" className="fw-bold mb-1">
          {movie.title}
        </CardTitle>
        <div className="text-muted mb-2">
          <small>{movie.year}</small>
        </div>
        <div className="mb-2">
          {movie.genre.map((g) => (
            <Badge key={g} color="secondary" className="me-1 mb-1">
              {g}
            </Badge>
          ))}
        </div>
        <CardText className="text-muted flex-grow-1 small">
          {movie.synopsis}
        </CardText>
        <div className="d-flex align-items-center mt-auto">
          <BsStarFill className="text-warning me-1" />
          <strong>{movie.rating}</strong>
        </div>
      </CardBody>
    </Card>
  )
}

export default MovieCard
