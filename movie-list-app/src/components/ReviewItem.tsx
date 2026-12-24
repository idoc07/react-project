import { useState } from 'react';
import Markdown from 'react-markdown';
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

  return (
    <div className='review'>
      <strong className='author-name'>{review.author}</strong>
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