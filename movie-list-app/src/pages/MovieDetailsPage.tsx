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

  function getGenres() {
    if (movie) {
      return movie.genres.map((genre) => genre.name).join(', ');
    }

    return;
  }

  function getRuntime() {
    if (movie) {
      const minutes = movie.runtime;
      return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
    }

    return;
  }

  function getReleaseDate() {
    if (movie) {
      return dayjs(movie.release_date).format('DD/MM/YYYY');
    }

    return;
  }

  function getVoteAverage() {
    if (movie) {
      return movie.vote_average.toFixed(1);
    }

    return;
  }

  function getVoteCount() {
    if (movie) {
      return movie.vote_count;
    }
    
    return;
  }

  return (
    <>
      <title>{movie.title}</title>

      <div className='extended-movie-details'>
        <img className='movie-poster' src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} />
        <div>
          <h1 className='movie-title'>{movie.title}</h1>
          <div className='facts'>
            {getReleaseDate() && (
              <>
                <span className='release-date'>{getReleaseDate()}</span>
                {' • '}
              </>
            )}
            {getGenres() && (
              <>
                <span className='genres'>{getGenres()}</span>
                {' • '}
              </>
            )}
            <span className='runtime'>{getRuntime()}</span>
          </div>
          <div className='rating'>
            {getVoteAverage() && (
              <>
                <span className='vote_average'>{getVoteAverage()}</span>
                <img className='star' src={'../../public/images/ic_star_rate_14.png'} />
                <span className='vote_count'>({getVoteCount()})</span>
              </>
            )}
          </div>
          <p className='movie-overview'>{movie.overview}</p>
        </div>
      </div>
    </>
  );
}