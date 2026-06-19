import { Input, Label, Row, Col } from 'reactstrap'
import { BsSearch } from 'react-icons/bs'

const GENRES = [
  "Action", "Adventure", "Animation", "Biography", "Comedy",
  "Crime", "Drama", "Fantasy", "History", "Horror", "Music",
  "Mystery", "Romance", "Sci-Fi", "Thriller", "War", "Western"
]

const YEARS = Array.from({ length: 26 }, (_, i) => 2000 + i)

function SearchBar({ searchTerm, selectedGenre, selectedYear, onSearchChange, onGenreChange, onYearChange }) {
  return (
    <div className="search-bar bg-white p-3 rounded shadow-sm mb-4">
      <Row className="align-items-end g-2">
        <Col xs="12" md="5">
          <Label for="search" className="form-label fw-semibold small">
            <BsSearch className="me-1" />
            Search
          </Label>
          <Input
            id="search"
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </Col>
        <Col xs="6" md="3">
          <Label for="genre" className="form-label fw-semibold small">Genre</Label>
          <Input
            id="genre"
            type="select"
            value={selectedGenre}
            onChange={(e) => onGenreChange(e.target.value)}
          >
            <option value="">All Genres</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </Input>
        </Col>
        <Col xs="6" md="3">
          <Label for="year" className="form-label fw-semibold small">Year</Label>
          <Input
            id="year"
            type="select"
            value={selectedYear}
            onChange={(e) => onYearChange(e.target.value)}
          >
            <option value="">All Years</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </Input>
        </Col>
        <Col xs="12" md="1" className="d-flex justify-content-end">
          <span className="text-muted small">40 films</span>
        </Col>
      </Row>
    </div>
  )
}

export default SearchBar
