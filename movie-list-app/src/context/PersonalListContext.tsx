import { useState, useEffect, type ReactNode } from 'react';
import type { Movie, PersonalListMovie } from '../types/movie';
import { PersonalListContext } from '../hooks/usePersonalList';

const STORAGE_KEY = 'my_personal_movie_list';

export function PersonalListProvider({ children }: { children: ReactNode }) {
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

  return (
    <PersonalListContext.Provider value={{ personalList, addMovie, removeMovie, rateMovie }}>
      {children}
    </PersonalListContext.Provider>
  );
}