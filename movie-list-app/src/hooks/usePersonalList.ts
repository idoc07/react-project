import { createContext, useContext } from 'react';
import type { Movie, PersonalListMovie } from '../types/movie';

export interface PersonalListContextType {
  personalList: PersonalListMovie[];
  addMovie: (movie: Movie) => void;
  removeMovie: (movieId: number) => void;
  rateMovie: (movieId: number, rating: number | undefined) => void;
}

export const PersonalListContext = createContext<PersonalListContextType | null>(null);

export function usePersonalList() {
  const context = useContext(PersonalListContext);
  if (!context) {
    throw new Error('usePersonalList must be used within a PersonalListProvider');
  }
  return context;
}