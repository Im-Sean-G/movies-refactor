import React from 'react'
import MovieCard from '../Ui/MovieCard'
import ShowingResults from './ShowingResults'

function Layout({ movies = [], loading, error, searchQuery }) {
  const movieList = Array.isArray(movies) ? movies : [];

  return (
    <div className="movies__wrapper">
      <div className="movies__toolbar">
        <ShowingResults query={searchQuery} />
        <label htmlFor="movie-sort">Sort by</label>
        <select id="movie-sort">
          <option value="title">Title (A-Z)</option>
          <option value="year">Year (newest)</option>
          <option value="year-oldest">Year (oldest)</option>
          <option value="rating">IMDb rating (highest)</option>
          <option value="rating-lowest">IMDB Rating (lowest)</option>
        </select>
      </div>
      {loading && <p className="movies__status" role="status">Loading movies...</p>}
      {!loading && error && <p className="movies__status" role="alert">{error}</p>}
      {!loading && !error && movieList.length === 0 && (
        <p className="movies__status">No movies to display.</p>
      )}
      <div className="movies__grid" id="movies-grid">
        {movieList.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default Layout
