import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { Movie, Genre } from '../types/movie';
import {
  searchMovies,
  getPopularMovies,
  getGenres,
  getMoviesByGenre,
  IMAGE_BASE_URL,
} from '../services/tmdb';
import { usePersonalList } from '../context/PersonalListContext';
import './SearchPage.css';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [results, setResults] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(false);

  const { personalList, addMovie, removeMovie } = usePersonalList();
  const navigate = useNavigate();
  
  const urlQuery = searchParams.get('q') || '';
  const selectedGenreParam = searchParams.get('genre') || '';
  const selectedGenreId = selectedGenreParam ? Number(selectedGenreParam) : null;

  useEffect(() => {
    getGenres()
      .then(setGenres)
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    setLoading(true);

    let fetchPromise: Promise<Movie[]>;
    if (urlQuery) {
      fetchPromise = searchMovies(urlQuery);
    } else if (selectedGenreId) {
      fetchPromise = getMoviesByGenre(selectedGenreId);
    } else {
      fetchPromise = getPopularMovies();
    }

    fetchPromise
      .then(setResults)
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [urlQuery, selectedGenreId]);

  const displayedMovies =
    urlQuery && selectedGenreId
      ? results.filter((movie) => movie.genre_ids?.includes(selectedGenreId))
      : results;
  
  const handleGenreChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newGenre = e.target.value;
    const nextParams = new URLSearchParams(searchParams);

    if (newGenre) {
      nextParams.set('genre', newGenre);
    } else {
      nextParams.delete('genre');
    }

    setSearchParams(nextParams);
  };

  const watchMovieDetails = async (movieId: number) => {
    navigate(`/details/${movieId}`);
  }

  const handleViewReviews = (movieId: number) => {
    navigate(`/details/${movieId}#reviews`);
  };

  const selectedGenreName = genres.find((genre) => genre.id === selectedGenreId)?.name;

  const getPopularHeading = (genreName?: string) => {
    if (!genreName) return 'Popular movies';

    if (/\bmovies?\b/i.test(genreName)) {
      const formattedName = genreName.replace(/\bmovie$/i, 'movies');
      return `Popular ${formattedName}`;
    }

    return `Popular ${genreName} movies`;
  };


  return (
    <div className='search-page'>
      <title>{urlQuery ? `Search: ${urlQuery}` : 'Popular movies'}</title>

      <div className='results-header'>
        <h2 className='search-results-title'>
          {urlQuery
            ? `Search results for "${urlQuery}"`
            : getPopularHeading(selectedGenreName)}
        </h2>

        <div className='genre-filter'>
          <label htmlFor='genre-select'>Filter by genre: </label>
          <select
            id='genre-select'
            className='genre-select'
            value={selectedGenreParam}
            onChange={handleGenreChange}
          >
            <option value=''>All genres</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {loading ? (
        <p>Loading movies...</p>
      ) : results.length === 0 ? (
        <p>No movies found matching your criteria.</p>
      ) : (
        <div className='search-results'>
          {results.map((movie) => {
            const isInList = personalList.some((item) => item.id === movie.id);

            return (
              <div className='movie-card' key={movie.id}>
                {movie.poster_path && (
                  <img
                    src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                    alt={movie.title}
                  />
                )}
                <h4 className='movie-title'>{movie.title}</h4>
                <button
                  className='movie-details-button'
                  onClick={() => watchMovieDetails(movie.id)}
                >
                  Movie details
                </button>
                <button
                  className='reviews-button'
                  onClick={() => handleViewReviews(movie.id)}
                >
                  Reviews
                </button>
                <button
                  className={
                    isInList ? 'remove-from-list-button' : 'add-to-list-button'
                  }
                  onClick={() =>
                    (isInList ? removeMovie(movie.id) : addMovie(movie))
                  }
                  title={
                    isInList
                      ? 'Click to remove from your list'
                      : 'Add to your list'
                  }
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