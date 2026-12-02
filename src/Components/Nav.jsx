import React from 'react'

function Nav() {
  return (
    <div className="movies__nav nav">
      <div className="logo">
        <h1 className="logo__title">Streamr</h1>
        <p className="nav__subheader">
          Everything you wanted to know <br /> about your favorite movies
        </p>
      </div>
      <div className="search">
        <input
          className="search__input"
          type="text"
          placeholder="Search for a movie..."
          id="search-input"
        />
        <button className="search__button not__loading" type="button">
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
    </div>
  )
}

export default Nav
