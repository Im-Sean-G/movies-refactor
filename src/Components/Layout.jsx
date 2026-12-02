import React from 'react'


function Layout() {
  return (
    <div className="movies__wrapper">
      <div className="movies__toolbar">
        <label for="movie-sort">Sort by</label>
        <select id="movie-sort">
          <option value="title">Title (A-Z)</option>
          <option value="year">Year (newest)</option>
          <option value="year-oldest">Year (oldest)</option>
          <option value="rating">IMDb rating (highest)</option>
          <option value="rating-lowest">IMDB Rating (lowest)</option>
        </select>
      </div>
      <div className="movies__grid" id="movies-grid"></div>
    </div>
  )
}

export default Layout
