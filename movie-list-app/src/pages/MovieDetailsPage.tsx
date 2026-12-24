import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import dayjs from 'dayjs';
import type { MovieDetails } from '../types/movie';
import { getMovieDetails, IMAGE_BASE_URL } from '../services/tmdb';
import { usePersonalList } from '../hooks/usePersonalList';
import './MovieDetailsPage.css';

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

  const releaseDate = movie.release_date
    ? dayjs(movie.release_date).format('DD/MM/YYYY')
    : null;
  const genres = movie.genres.map((genre) => genre.name).join(', ');
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : null;
  
  const facts = [releaseDate, genres, runtime].filter(Boolean);

  const reviews = movie.reviews.results;

  return (
    <div className='movie-details-page'>
      <title>{movie.title}</title>

      <Link to='/' className='back-link'>← Back to search</Link>

      <div className='extended-movie-details'>
        <img className='movie-poster' src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} />
        <div>
          <h1 className='movie-title'>{movie.title}</h1>

          {facts.length > 0 && (
            <div className='facts'>{facts.join(' • ')}</div>
          )}

          {movie.vote_count > 0 && (
            <div className='rating'>
              <span className='vote_average'>{movie.vote_average.toFixed(1)}</span>
              <img className='star' src='../../public/images/ic_star_rate_14.png' alt='star' />
              <span className='vote_count'>({movie.vote_count})</span>
            </div>
          )}

          <p className='movie-overview'>{movie.overview}</p>
        </div>
      </div>
      <div className='movie-reviews'>
        <h3 className='reviews-title'>Reviews ({reviews.length})</h3>
        {reviews.length === 0 ? (
          <p>No reviews available for this movie.</p>
        ) : (
          reviews.map((rev) => (
            <p className='review' key={rev.id}>
              <strong className='author-name'>{rev.author}:</strong>{' '}
              <span className='review-content'>{rev.content}</span>
            </p>
          ))
        )}
      </div>
    </div>
  );
}