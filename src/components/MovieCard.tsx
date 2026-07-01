import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="movie-card">
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="movie-poster"
      />

      <h2>{movie.Title}</h2>

      <p>Year: {movie.Year}</p>
    </div>
  );
}

export default MovieCard;