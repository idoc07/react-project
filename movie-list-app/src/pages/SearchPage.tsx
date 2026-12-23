import { useState } from 'react';
import { useNavigate } from 'react-router';
import type { Movie, Review } from '../types/movie';
import { searchMovies, getMovieReviews, IMAGE_BASE_URL } from '../services/tmdb';
import { usePersonalList } from '../hooks/usePersonalList';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [selectedReviews, setSelectedReviews] = useState<Review[]>([]);
  const { personalList, addMovie, removeMovie, rateMovie } = usePersonalList();

  const navigate = useNavigate();

  const watchMovieDetails = async (movieId: number) => {
    navigate(`/details/${movieId}`);
  }

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const movies = await searchMovies(query);
    setResults(movies);
  };

  const handleViewReviews = async (movieId: number) => {
    const reviews = await getMovieReviews(movieId);
    setSelectedReviews(reviews);
  };

  return (
    <div style={{ padding: '20px' }}>
      <form className='search-movie' onSubmit={handleSearch}>
        <input
          className='search-movie-input'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
        />
        <button className='search-movie-button' type="submit">Search</button>
      </form>

      <h2 className='search-results-title'>Search results</h2>
      <div className='search-results' style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {results.map((movie) => (
          <div className='movie-details' key={movie.id} style={{ width: '200px' }}>
            {movie.poster_path && (
              <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} width="100%" />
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
      {personalList.map((movie) => (
        <div className='movie-from-list' key={movie.id}>
          <span>
            {movie.title} | Your rating: {movie.userRating ? `${movie.userRating} / 10` : 'Not yet rated'}
          </span>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
            <button className='rating-button' key={star} onClick={() => rateMovie(movie.id, star)}>
              {star}★
            </button>
          ))}
          <button className='remove-button' onClick={() => removeMovie(movie.id)}>Remove</button>
        </div>
      ))}

      {selectedReviews.length > 0 && (
        <div className='movie-reviews'>
          <h3 className='reviews-title'>Reviews</h3>
          {selectedReviews.map((rev) => (
            <p className='review' key={rev.id}>
              <strong className='author-name'>{rev.author}:</strong>
              <span className='review-content'>{rev.content.slice(0, 200)}</span>...
              <strong className='link-to-review'>
                <a href={rev.url} target='_blank'>Read more</a>
              </strong>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}