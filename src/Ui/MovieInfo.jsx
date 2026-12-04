import React from 'react'

function MovieInfo({ movie }) {
  const rating = movie.imdbRating && movie.imdbRating !== 'N/A'
    ? `${movie.imdbRating}/10`
    : 'Not rated'

  const details = [
    ['Genre', movie.Genre],
    ['Director', movie.Director],
    ['Actors', movie.Actors],
    ['Plot', movie.Plot],
    ['Awards', movie.Awards],
  ]

  return (
    <div className="movie-info">
      <div className="movie-info__poster">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
        ) : (
          <div className="movie-info__poster-placeholder">Poster unavailable</div>
        )}
        <div className="movie-info__poster-caption">
          <h1 className="movie-info__title">{movie.Title}</h1>
          <div className="movie-info__meta">
            <span>{movie.Released || 'Release date unavailable'}</span>
            <span>{rating}</span>
          </div>
        </div>
      </div>

      <div className="movie-info__details">
        {details.map(([label, value]) => (
          <section className="movie-info__section" key={label}>
            <h2>{label}</h2>
            <p>{value && value !== 'N/A' ? value : 'Unavailable'}</p>
          </section>
        ))}
      </div>
    </div>
  )
}

export default MovieInfo