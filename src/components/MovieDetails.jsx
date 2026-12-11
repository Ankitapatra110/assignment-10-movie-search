
function MovieDetails({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="details-container">
      <button onClick={onClose}>Back to Movies</button>

      <div className="details-content">
        <img src={movie.Poster} alt={movie.Title} />

        <div>
          <h2>{movie.Title}</h2>
          <p><b>Year:</b> {movie.Year}</p>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Director:</b> {movie.Director}</p>
          <p><b>Actors:</b> {movie.Actors}</p>
          <p><b>Plot:</b> {movie.Plot}</p>
          <p><b>IMDb Rating:</b> ⭐ {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
