
function MovieCard({ movie, onSelect, isFavorite, onFavorite }) {
  return (
    <div className="movie-card">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster"
        }
        alt={movie.Title}
      />

      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>Year: {movie.Year}</p>

        <button onClick={() => onSelect(movie.imdbID)}>
          View Details
        </button>

        <button onClick={() => onFavorite(movie)}>
          {isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
