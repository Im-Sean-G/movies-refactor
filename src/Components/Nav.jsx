import React from 'react'

function Nav({ searchTerm, onSearchTermChange, onSearchSubmit, loading }) {
  return (
    <div className="movies__nav nav">
      <div className="logo">
        <h1 className="logo__title">Streamr</h1>
        <p className="nav__subheader">
          Everything you wanted to know <br /> about your favorite movies
        </p>
      </div>
      <form className="search" onSubmit={onSearchSubmit}>
        <input
          className="search__input"
          type="text"
          placeholder="Search for a movie..."
          id="search-input"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
        />
        <button className="search__button not__loading" type="submit" disabled={loading}>
          {loading ? (
            'Searching...'
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>
          )}
        </button>
      </form>
    </div>
  )
}

export default Nav
