import React from 'react';
import { StarIcon } from 'lucide-react';

export function StarRating({ rating, size = 'sm' }: {rating: number;size?: 'sm' | 'md';}) {
  const cls = size === 'sm' ? 'h-3.5 w-3.5' : 'h-5 w-5';
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} / 5`}>
      {[1, 2, 3, 4, 5].map((i) =>
      <StarIcon
        key={i}
        className={`${cls} ${i <= Math.round(rating) ? 'fill-brand-500 text-brand-500' : 'fill-line text-line'}`} />

      )}
    </span>);

}