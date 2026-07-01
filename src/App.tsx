import { useState, useEffect } from "react";
import "./App.css";
import type { Movie } from "./types/movie";
import { searchMovies } from "./services/api";
import SearchBar from "./components/SearchBar";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);

  // Load movies when the app starts
  useEffect(() => {
    const loadHomeMovies = async () => {
      const result = await searchMovies("Marvel");
      setMovies(result);
    };
    

    loadHomeMovies();
  }, []);

  // Search movies
  const handleSearch = async () => {
    if (!search.trim()) return;

    const result = await searchMovies(search);
    setMovies(result);
  };

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">🎬 MovieHub</h2>

        <ul className="nav-links">
          <li>Home</li>
          <li>Movies</li>
          <li>Trending</li>
          <li>About</li>
        </ul>
      </nav>

      {/* Search Bar */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
      />

      {/* Movie Grid */}
      <div className="movie-grid">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div className="movie-card" key={movie.imdbID}>
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={movie.Title}
              />

              <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
              </div>
            </div>
          ))
        ) : (
          <h2 className="empty">Loading movies...</h2>
        )}
      </div>
    </div>
  );
}

export default App;