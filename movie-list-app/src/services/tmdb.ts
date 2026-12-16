import type { Movie, Review } from "../types/movie";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://tmdb.org/t/p/w500';

export const searchMovies = async (query: string): Promise<Movie[]> => {
  if (!query.trim()) return [];
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  console.log(data);
  return data.results || [];
};

export const getMovieReviews = async (movieId: number): Promise<Review[]> => {
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}/reviews?api_key=${API_KEY}`
  );
  const data = await response.json();
  console.log(data);
  return data.results || [];
};