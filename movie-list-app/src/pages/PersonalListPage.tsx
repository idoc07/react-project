import { useNavigate } from 'react-router';
import { usePersonalList } from '../context/PersonalListContext';
import { IMAGE_BASE_URL } from '../services/tmdb';
import { StarRating } from '../components/StarRating';
import './PersonalListPage.css';

export function PersonalListPage() {
  const { personalList, removeMovie, rateMovie } = usePersonalList();
  const navigate = useNavigate();

  return (
    <div className='personal-list-page'>
      <title>Your personal list</title>

      <h2 className='personal-list-title'>Your personal list ({personalList.length})</h2>

      {personalList.length === 0 ? (
        <div className='empty-list'>
          <p>Your list is currently empty.</p>
          <button onClick={() => navigate('/')}>Explore movies</button>
        </div>
      ) : (
        <div className='personal-list-items'>
          {personalList.map((movie) => (
            <div className='personal-movie-item' key={movie.id}>
              {movie.poster_path && (
                <img
                  className='list-poster'
                  src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                  alt={movie.title}
                  onClick={() => navigate(`/details/${movie.id}`)}
                />
              )}

              <div className='list-movie-details'>
                <h3
                  className='list-movie-title'
                  onClick={() => navigate(`/details/${movie.id}`)}
                >
                  {movie.title}
                </h3>

                <div className='list-rating-row'>
                  <span className='list-user-rating'>
                    Your rating:{' '}
                    <strong>
                      {movie.userRating ? `${movie.userRating} / 10` : 'Not yet rated'}
                    </strong>
                  </span>

                  <StarRating
                    rating={movie.userRating}
                    onRate={(star) => rateMovie(movie.id, star)}
                  />
                </div>
              </div>

              <div className='list-movie-actions'>
                <button
                  className='details-btn'
                  onClick={() => navigate(`/details/${movie.id}`)}
                >
                  Details
                </button>

                <button
                  className='list-remove-btn'
                  onClick={() => removeMovie(movie.id)}
                >
                  Remove
                </button>

                <button
                  className='reviews-btn'
                  onClick={() => navigate(`/details/${movie.id}#reviews`)}
                >
                  Reviews
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}