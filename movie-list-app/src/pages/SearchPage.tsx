import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { Movie, Review } from '../types/movie';
import { searchMovies, getMovieReviews, IMAGE_BASE_URL } from '../services/tmdb';
import { usePersonalList } from '../hooks/usePersonalList';
import { StarRating } from '../components/StarRating';
import './SearchPage.css';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Movie[]>([]);
  const [selectedReviews, setSelectedReviews] = useState<Review[]>([]);
  const { personalList, addMovie, removeMovie, rateMovie } = usePersonalList();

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

  const handleViewReviews = async (movieId: number) => {
    const reviews = await getMovieReviews(movieId);
    setSelectedReviews(reviews);
  };

  return (
    <div className='search-page'>
      <form className='search-movie' onSubmit={handleSearch}>
        <input
          className='search-movie-input'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
        />
        <button className='search-movie-button' type='submit'>Search</button>
      </form>

      <h2 className='search-results-title'>Search results</h2>
      <div className='search-results'>
        {results.map((movie) => (
          <div className='movie-card' key={movie.id}>
            {movie.poster_path && (
              <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} />
            )}
            <h4 className='movie-title'>{movie.title}</h4>
            <button className='movie-details-button' onClick={() => watchMovieDetails(movie.id)}>
              Movie details
            </button>
            <button className='add-to-list-button' onClick={() => addMovie(movie)}>
              Add to your list
            </button>
            <button className='reviews-button' onClick={() => handleViewReviews(movie.id)}>
              Reviews
            </button>
          </div>
        ))}
      </div>

      <h2 className='personal-list-title'>Your personal list ({personalList.length})</h2>
      <div className='personal-list'>
        {personalList.map((movie) => (
          <div className='movie-from-list' key={movie.id}>
            <div className='list-movie-info'>
              <strong>{movie.title}</strong>{' '}
              <span>
                Your rating: {movie.userRating ? `${movie.userRating} / 10` : 'Not yet rated'}
              </span>
            </div>
            <StarRating
              rating={movie.userRating}
              onRate={(star) => rateMovie(movie.id, star)}
            />
            <button className='remove-button' onClick={() => removeMovie(movie.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      {selectedReviews.length > 0 && (
        <div className='movie-reviews'>
          <h3 className='reviews-title'>Reviews</h3>
          {selectedReviews.map((rev) => (
            <p className='review' key={rev.id}>
              <strong className='author-name'>{rev.author}:</strong>{' '}
              <span className='review-content'>{rev.content.slice(0, 200)}</span>...{' '}
              <a href={rev.url} target='_blank' rel='noreferrer'>Read more</a>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}