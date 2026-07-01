import type { Movie } from "../types/movie";

const API_KEY = "7ac844a2";

export async function searchMovies(
  movieName: string
): Promise<Movie[]> {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${encodeURIComponent(movieName)}&apikey=${API_KEY}`
  );

  const data = await response.json();
  console.log("data--->>",data)
  return data.Search || [];
}