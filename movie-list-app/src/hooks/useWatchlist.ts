import { useState, useEffect } from 'react';
import type { Movie, WatchlistMovie } from '../types/movie';

const STORAGE_KEY = 'my_movie_watchlist';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistMovie[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  const addMovie = (movieToAdd: Movie) => {
    setWatchlist((prev) =>
      prev.some((movie) => movie.id === movieToAdd.id) ? prev : [...prev, movieToAdd]
    );
  };

  const removeMovie = (movieId: number) => {
    setWatchlist((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const rateMovie = (movieId: number, rating: number) => {
    setWatchlist((prev) =>
      prev.map((movie) => (movie.id === movieId ? { ...movie, userRating: rating } : movie))
    );
  };

  return { watchlist, addMovie, removeMovie, rateMovie };
}