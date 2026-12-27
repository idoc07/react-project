import { useState } from 'react';
import Markdown from 'react-markdown';
import dayjs from 'dayjs';
import type { Review } from '../types/movie';
import './ReviewItem.css';

interface Props {
  review: Review;
}

const MAX_LENGTH = 300;

export function ReviewItem({ review }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);

  const isLong = review.content.length > MAX_LENGTH;
  const displayedContent =
    isExpanded || !isLong
      ? review.content
      : `${review.content.slice(0, MAX_LENGTH)}...`;
  
  const reviewDate = review.created_at
    ? dayjs(review.created_at).format('DD/MM/YYYY')
    : null;
  
  const ratingValue = review.author_details?.rating;
  const reviewRating =
    ratingValue !== null && ratingValue !== undefined ? (
      <>
        <span className='review-vote'>{ratingValue}</span>
        <span className='star'>★</span>
      </>
    ) : null;
  
  const reviewFacts = [
    { className: 'review-date', value:  reviewDate},
    { className: 'review-rating', value:  reviewRating},
  ].filter((item) => Boolean(item.value));

  return (
    <div className='review'>
      <strong className='author-name'>{review.author}</strong>
      
      {reviewFacts.length > 0 && (
        <div className='review-facts'>
          {reviewFacts.map((fact) => (
            <span className={fact.className}>{fact.value}</span>
          ))}
        </div>
      )}

      <div className='review-content'>
        <Markdown>{displayedContent}</Markdown>
      </div>
      {isLong && (
        <button
          className='read-more-button'
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  );
}