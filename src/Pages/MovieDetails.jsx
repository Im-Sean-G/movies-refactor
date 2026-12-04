import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import MovieInfo from '../Ui/MovieInfo'

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const apiKey = process.env.REACT_APP_OMDB_API_KEY
    const controller = new AbortController()

    if (!apiKey) {
      setError('Missing OMDb API key. Add REACT_APP_OMDB_API_KEY to your .env file and restart the app.')
      setLoading(false)
      return () => controller.abort()
    }

    async function fetchMovie() {
      setLoading(true)
      setError('')
      setMovie(null)

      try {
        const params = new URLSearchParams({ i: id, apikey: apiKey })
        const response = await fetch(`https://www.omdbapi.com/?${params}`, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Request failed (${response.status}). Please try again.`)
        }

        const data = await response.json()
        if (data.Response === 'False') {
          throw new Error(data.Error || 'Unable to find this movie.')
        }

        setMovie(data)
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          console.error('Error fetching movie details from OMDb:', fetchError)
          setError(fetchError.message || 'Unable to load movie details.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchMovie()
    return () => controller.abort()
  }, [id])

  return (
    <main className="movies__wrapper">
      <div className="movie-details__container">
        <button className="back__button" onClick={() => navigate('/')}>
          &larr; Back
        </button>
        {loading && <p className="movies__status" role="status">Loading movie details...</p>}
        {!loading && error && <p className="movies__status" role="alert">{error}</p>}
        {!loading && movie && <MovieInfo movie={movie} />}
      </div>
    </main>
  )
}

export default MovieDetails
