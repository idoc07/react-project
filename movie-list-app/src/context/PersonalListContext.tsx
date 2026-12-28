import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Movie, PersonalListMovie } from '../types/movie';

const STORAGE_KEY = 'my_personal_movie_list';

interface PersonalListContextType {
  personalList: PersonalListMovie[];
  addMovie: (movie: Movie) => void;
  removeMovie: (movieId: number) => void;
  rateMovie: (movieId: number, rating: number | undefined) => void;
}

const PersonalListContext = createContext<PersonalListContextType | null>(null);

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

export function usePersonalList() {
  const context = useContext(PersonalListContext);
  if (!context) {
    throw new Error('usePersonalList must be used within a PersonalListProvider');
  }
  return context;
}