import type { Movie, Review, MovieDetails, Genre } from "../types/movie";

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

export const getMovieDetails = async (movieId: string): Promise<MovieDetails> => {
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,videos,reviews&include_video_language=en,he`
  );
  if (!response.ok) {
    throw new Error('Failed to load movie details');
  }
  return response.json();
};

export const getPopularMovies = async (): Promise<Movie[]> => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );
  const data = await response.json();
  return data.results || [];
};

export const getGenres = async (): Promise<Genre[]> => {
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
  );
  const data = await response.json();
  return data.genres || [];
};

export const getMoviesByGenre = async (genreId: number): Promise<Movie[]> => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`
  );
  const data = await response.json();
  return data.results || [];
};