import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch("http://localhost:3001/api/movies");
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setMovies(data);
      } catch (err) {
        console.error("Failed to fetch movies:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  if (loading) return <p className="loading">Loading movies...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="App">
      <h1 className="title">🎬 Movie Gallery</h1>
      <div className="movies-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <div className="movie-header">
              <h3>{movie.title || movie.original_title}</h3>
              <span className="rating">{movie.vote_average || "N/A"} ⭐</span>
            </div>
            <p className="release"><strong>Release:</strong> {movie.release_date || "N/A"}</p>
            <p className="overview">{movie.overview}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
