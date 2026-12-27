import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { Movie } from '../types/movie';
import { searchMovies, IMAGE_BASE_URL } from '../services/tmdb';
import { usePersonalList } from '../hooks/usePersonalList';
import './SearchPage.css';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Movie[]>([]);
  const { personalList, addMovie, removeMovie } = usePersonalList();

  const navigate = useNavigate();

  useEffect(() => {
    const urlQuery = searchParams.get('q');
    if (urlQuery) {
      setQuery(urlQuery);
      searchMovies(urlQuery).then(setResults);
    } else {
      setResults([]);
    }
  }, [searchParams]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const watchMovieDetails = async (movieId: number) => {
    navigate(`/details/${movieId}`);
  }

  const handleViewReviews = (movieId: number) => {
    navigate(`/details/${movieId}#reviews`);
  };

  return (
    <div className='search-page'>
      <title>Search movie</title>

      <div className='navbar'>
        <form className='search-movie' onSubmit={handleSearch}>
          <input
            className='search-movie-input'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a movie..."
          />
          <button className='search-movie-button' type='submit'>Search</button>
        </form>
        <button
          className='personal-list-button'
          onClick={() => navigate('/personal-list')}
        >
          Your personal list
        </button>
      </div>

      <h2 className='search-results-title'>Search results</h2>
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
          )
        })}
      </div>
    </div>
  );
}