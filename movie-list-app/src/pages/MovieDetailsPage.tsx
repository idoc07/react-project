import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import type { MovieDetails } from '../types/movie';
import { getMovieDetails, IMAGE_BASE_URL } from '../services/tmdb';
import { usePersonalList } from '../hooks/usePersonalList';

export function MovieDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const { personalList, addMovie, removeMovie, rateMovie } = usePersonalList();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getMovieDetails(id)
      .then((data) => setMovie(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [id]);


  if (loading) {
    return <div style={{ padding: '20px' }}>Loading details...</div>;
  }
  if (!movie) {
    return <div style={{ padding: '20px' }}>Movie not found.</div>;
  }

  console.log(movie);

  return (
    <>
      <h1>Title: {movie.title}</h1>
      <p>Description: {movie.overview}</p>
    </>
  );
}