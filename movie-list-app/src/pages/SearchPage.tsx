import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { Movie } from '../types/movie';
import { searchMovies, getPopularMovies, IMAGE_BASE_URL } from '../services/tmdb';
import { usePersonalList } from '../context/PersonalListContext';
import './SearchPage.css';

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const { personalList, addMovie, removeMovie } = usePersonalList();

  const navigate = useNavigate();
  const urlQuery = searchParams.get('q');

  useEffect(() => {
    setLoading(true);
    const fetchMovies = urlQuery
      ? searchMovies(urlQuery)
      : getPopularMovies();

    fetchMovies
      .then(setResults)
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [urlQuery]);

  const watchMovieDetails = async (movieId: number) => {
    navigate(`/details/${movieId}`);
  }

  const handleViewReviews = (movieId: number) => {
    navigate(`/details/${movieId}#reviews`);
  };

  return (
    <div className='search-page'>
      <title>{urlQuery ? `Search: ${urlQuery}` : 'Popular movies'}</title>

      <h2 className='search-results-title'>
        {urlQuery ? `Search results for "${urlQuery}"` : 'Popular movies'}
      </h2>
      
      {loading ? (
        <p>Loading movies...</p>
      ) : results.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <div className='search-results'>
          {results.map((movie) => {
            const isInList = personalList.some((item) => item.id === movie.id);

            return (
              <div className='movie-card' key={movie.id}>
                {movie.poster_path && (
                  <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} />
                )}
                <h4 className='movie-title'>{movie.title}</h4>
                <button className='movie-details-button' onClick={() => watchMovieDetails(movie.id)}>
                  Movie details
                </button>
                <button className='reviews-button' onClick={() => handleViewReviews(movie.id)}>
                  Reviews
                </button>
                <button
                  className={isInList ? 'remove-from-list-button' : 'add-to-list-button'}
                  onClick={() => (isInList ? removeMovie(movie.id) : addMovie(movie))}
                  title={isInList ? 'Click to remove from your list' : 'Add to your list'}
                >
                  {isInList ? '✓ In your list' : '+ Add to your list'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}