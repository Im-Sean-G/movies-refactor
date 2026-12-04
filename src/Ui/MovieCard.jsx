import React from 'react'
import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <div className="movie-card__thumb">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
        ) : (
          <div className="movie-card__poster-placeholder">Poster unavailable</div>
        )}
        <div className="movie-card__details">
          <Link className="movie-card__title" to={`/movie/${movie.imdbID}`}>
            {movie.Title}
          </Link>
          <div className="movie-card__meta">
            <span>{movie.Year}</span>
            <span>{movie.Type}</span>
          </div>
          <div className="movie-card__imdb" aria-label="IMDb rating">
            IMDb <strong>{movie.imdbRating || 'Unavailable'}</strong>
          </div>
        </div>
      </div>
    </article>
  )
}

export default MovieCard
