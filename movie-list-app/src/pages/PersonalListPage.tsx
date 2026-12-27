import { useNavigate, Link } from 'react-router';
import { usePersonalList } from '../hooks/usePersonalList';
import { StarRating } from '../components/StarRating';
import './PersonalListPage.css';

export function PersonalListPage() {
  const { personalList, removeMovie, rateMovie } = usePersonalList();

  const navigate = useNavigate();

  const watchMovieDetails = async (movieId: number) => {
    navigate(`/details/${movieId}`);
  }

  const handleViewReviews = (movieId: number) => {
    navigate(`/details/${movieId}#reviews`);
  };

  return (
    <div className='personal-list-page'>
      <title>Personal list</title>

      <Link to='/' className='back-link'>← Back to search</Link>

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
            <button className='added-movie-details-button' onClick={() => watchMovieDetails(movie.id)}>
              Movie details
            </button>
            <button className='added-movie-reviews-button' onClick={() => handleViewReviews(movie.id)}>
              Reviews
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}