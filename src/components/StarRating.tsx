import type { FC } from 'react';

const StarRating: FC<{ value: number; onChange: (value: number) => void }> = ({ value, onChange }) => {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((index) => (
        <button
          key={index}
          type="button"
          className={index <= value ? 'star active' : 'star'}
          onClick={() => onChange(index)}
          aria-label={`Rate ${index} stars`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;
