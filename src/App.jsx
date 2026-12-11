
import { useEffect, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import Pagination from "./components/Pagination";

import {
  searchMovies,
  getMovieDetails
} from "./services/movieApi";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [showFavorites, setShowFavorites] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Search movies from OMDb
  const handleSearch = async (pageNumber = 1) => {
    if (!search.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setError("");
    setSelectedMovie(null);
    setShowFavorites(false);

    try {
      const data = await searchMovies(search, pageNumber);

      if (data.Response === "True") {
        setMovies(data.Search);
        setPage(pageNumber);
        setTotalPages(Math.ceil(Number(data.totalResults) / 10));
      } else {
        setMovies([]);
        setError(data.Error);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  // Load initial movies
  useEffect(() => {
    const loadMovies = async () => {
      setSearch("Avengers");
      setLoading(true);

      try {
        const data = await searchMovies("Avengers", 1);

        if (data.Response === "True") {
          setMovies(data.Search);
          setTotalPages(Math.ceil(Number(data.totalResults) / 10));
        } else {
          setError(data.Error);
        }
      } catch (err) {
        setError("Unable to load movies.");
      }

      setLoading(false);
    };

    loadMovies();
  }, []);

  // Show full movie details
  const handleSelectMovie = async (id) => {
    setLoading(true);
    setError("");

    try {
      const data = await getMovieDetails(id);

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError(data.Error);
      }
    } catch (err) {
      setError("Unable to load movie details.");
    }

    setLoading(false);
  };

  // Add or remove favorites
  const handleFavorite = (movie) => {
    const alreadyFavorite = favorites.some(
      (item) => item.imdbID === movie.imdbID
    );

    if (alreadyFavorite) {
      setFavorites(
        favorites.filter((item) => item.imdbID !== movie.imdbID)
      );
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  // Show favorites
  const handleShowFavorites = () => {
    setShowFavorites(true);
    setSelectedMovie(null);
    setError("");
  };

  const displayedMovies = showFavorites ? favorites : movies;

  return (
    <div className="app">
      <Header />

      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={() => handleSearch(1)}
      />

      <div className="navigation">
        <button onClick={() => {
          setShowFavorites(false);
          setSelectedMovie(null);
        }}>
          All Movies
        </button>

        <button onClick={handleShowFavorites}>
          ❤️ Favorites ({favorites.length})
        </button>
      </div>

      {loading && <h2 className="message">Loading...</h2>}

      {error && <h3 className="error">{error}</h3>}

      {selectedMovie && !loading ? (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      ) : (
        <>
          {!loading && (
            <div className="movie-grid">
              {displayedMovies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onSelect={handleSelectMovie}
                  isFavorite={favorites.some(
                    (item) => item.imdbID === movie.imdbID
                  )}
                  onFavorite={handleFavorite}
                />
              ))}
            </div>
          )}

          {!loading && displayedMovies.length === 0 && !error && (
            <h2 className="message">
              {showFavorites
                ? "No favorite movies yet!"
                : "No movies found."}
            </h2>
          )}

          {!showFavorites && !selectedMovie && movies.length > 0 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={handleSearch}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
