import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './Components/Footer';
import Layout from './Components/Layout';
import Nav from './Components/Nav';
import React, { useCallback, useEffect, useState } from 'react';
import MovieDetails from './Pages/MovieDetails';

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSearch, setActiveSearch] = useState('Lord of the Rings');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchMovies = useCallback(async (title) => {
    const apiKey = process.env.REACT_APP_OMDB_API_KEY;
    if (!apiKey) {
      setMovies([]);
      setError('Missing OMDb API key. Add REACT_APP_OMDB_API_KEY to your .env file and restart the app.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ s: title, apikey: apiKey });
      const response = await fetch(`https://www.omdbapi.com/?${params}`);
      if (!response.ok) {
        throw new Error(`Request failed (${response.status}). Please try again.`);
      }

      const data = await response.json();
      if (data.Response === 'False') {
        setMovies([]);
        setError(data.Error || 'No movies found.');
        return;
      }

      const searchResults = Array.isArray(data.Search) ? data.Search : [];
      const moviesWithRatings = await Promise.all(
        searchResults.map(async (movie) => {
          try {
            const detailsParams = new URLSearchParams({
              i: movie.imdbID,
              apikey: apiKey,
            });
            const detailsResponse = await fetch(
              `https://www.omdbapi.com/?${detailsParams}`
            );
            if (!detailsResponse.ok) {
              throw new Error(`Request failed (${detailsResponse.status}).`);
            }

            const details = await detailsResponse.json();
            if (details.Response === 'False') {
              throw new Error(details.Error || 'OMDb could not load movie details.');
            }

            return { ...movie, imdbRating: details.imdbRating || 'N/A' };
          } catch (error) {
            console.error(`Unable to load IMDb rating for ${movie.Title}:`, error);
            return { ...movie, imdbRating: null };
          }
        })
      );
      setMovies(moviesWithRatings);
    } catch (error) {
      console.error('Error fetching data from OMDb API:', error);
      setMovies([]);
      setError(error.message || 'Unable to load movies. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    searchMovies('Lord of the Rings');
  }, [searchMovies]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const title = searchTerm.trim();
    if (title) {
      setActiveSearch(title);
      searchMovies(title);
    }
  };

  return (
    <Router>
      <div
        className="App"
        style={{
          backgroundImage: `url("${process.env.PUBLIC_URL}/assets/movies-background.jpg")`,
        }}
      >
        <Nav
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
          onSearchSubmit={handleSearchSubmit}
          loading={loading}
        />
        <Routes>
          <Route
            path="/"
            element={
              <Layout
                movies={movies}
                loading={loading}
                error={error}
                searchQuery={activeSearch}
              />}/>
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
