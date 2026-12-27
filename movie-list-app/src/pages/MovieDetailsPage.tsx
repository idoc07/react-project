import { useEffect, useState, useRef } from 'react';
import { useParams, useLocation, Link } from 'react-router';
import dayjs from 'dayjs';
import type { MovieDetails } from '../types/movie';
import { getMovieDetails, IMAGE_BASE_URL } from '../services/tmdb';
import { usePersonalList } from '../hooks/usePersonalList';
import { ReviewItem } from '../components/ReviewItem';
import { StarRating } from '../components/StarRating';
import './MovieDetailsPage.css';

export function MovieDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { hash } = useLocation();
  const reviewsSectionRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!loading && movie && hash === '#reviews' && reviewsSectionRef.current) {
      reviewsSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [loading, movie, hash]);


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
  
  const facts = [
    { className: 'release-date', value: releaseDate },
    { className: 'genres', value: genres },
    { className: 'runtime', value: runtime },
  ].filter((item) => Boolean(item.value));

  const reviews = movie.reviews.results;
  const savedMovie = personalList.find((m) => m.id === movie.id);

  return (
    <div className='movie-details-page'>
      <title>{movie.title}</title>

      <Link to='/' className='back-link'>← Back to search</Link>

      <div className='extended-movie-details'>
        <img className='movie-poster' src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} />
        <div>
          <h1 className='movie-title'>{movie.title}</h1>

          {facts.length > 0 && (
            <div className='facts'>
              {facts.map((fact, index) => (
                <span key={fact.className}>
                  {index > 0 && <span className='separator'> • </span>}
                  <span className={fact.className}>{fact.value}</span>
                </span>
              ))}
            </div>
          )}

          {movie.vote_count > 0 && (
            <div className='rating'>
              <span className='vote_average'>{movie.vote_average.toFixed(1)} / 10</span>
              <span className='star'>★</span>
              <span className='vote_count'>({movie.vote_count})</span>
            </div>
          )}

          <p className='movie-overview'>{movie.overview}</p>

          <div className='personal-actions'>
            {!savedMovie ? (
              <button onClick={() => addMovie(movie)}>+ Add to your list</button>
            ) : (
              <div>
                <span className='user-rating'>
                  Your rating: {savedMovie.userRating ? `${savedMovie.userRating} / 10` : 'Not yet rated'} 
                </span>
                <StarRating
                  rating={savedMovie.userRating}
                  onRate={(star) => rateMovie(movie.id, star)}
                />
                <button onClick={() => removeMovie(movie.id)}>Remove</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className='movie-reviews' ref={reviewsSectionRef}>
        <h3 className='reviews-title'>Reviews ({reviews.length})</h3>
        {reviews.length === 0 ? (
          <p>No reviews available for this movie.</p>
        ) : (
          reviews.map((rev) => <ReviewItem key={rev.id} review={rev} />)
        )}
      </div>
    </div>
  );
}