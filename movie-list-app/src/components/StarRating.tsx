import { useState } from 'react';
import './StarRating.css';

interface Props {
  rating?: number;
  maxStars?: number;
  onRate: (rating: number | undefined) => void;
}

export function StarRating({ rating = 0, maxStars = 10, onRate }: Props) {
  const [hoveredStar, setHoveredStar] = useState<number>(0);
  const activeRating = hoveredStar || rating;

  const handleStarClick = (star: number) => {
    onRate(star === rating ? undefined : star);
  };

  return (
    <div className='star-rating' onMouseLeave={() => setHoveredStar(0)}>
      {Array.from({ length: maxStars }, (_, i) => i + 1).map((star) => (
        <button
          key={star}
          type='button'
          className={`star-btn ${star <= activeRating ? 'filled' : ''}`}
          onClick={() => handleStarClick(star)}
          onMouseEnter={() => setHoveredStar(star)}
          title={star === rating ? 'Click again to clear rating' : `Rate ${star}/${maxStars}`}
          aria-label={`Rate ${star} out of ${maxStars}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
