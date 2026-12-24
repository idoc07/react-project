import { useState, useEffect } from 'react';
import type { Movie, PersonalListMovie } from '../types/movie';

const STORAGE_KEY = 'my_movie_personal_list';

export function usePersonalList() {
  const [personalList, setPersonalList] = useState<PersonalListMovie[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(personalList));
  }, [personalList]);

  const addMovie = (movieToAdd: Movie) => {
    setPersonalList((prev) =>
      prev.some((movie) => movie.id === movieToAdd.id) ? prev : [...prev, movieToAdd]
    );
  };

  const removeMovie = (movieId: number) => {
    setPersonalList((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const rateMovie = (movieId: number, rating: number | undefined) => {
    setPersonalList((prev) =>
      prev.map((movie) => (movie.id === movieId ? { ...movie, userRating: rating } : movie))
    );
  };

  return { personalList: personalList, addMovie, removeMovie, rateMovie };
}