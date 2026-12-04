import React from 'react'

function ShowingResults({ query }) {
  return (
    <p className="showing-results">
      Showing: <span>{query}</span>
    </p>
  )
}

export default ShowingResults
