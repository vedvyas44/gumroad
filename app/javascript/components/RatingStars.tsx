import { Star, StarHalf } from "@boxicons/react";
import { range } from "lodash-es";
import * as React from "react";

export const RatingStars = ({ rating }: { rating: number }) => {
  const roundedRating = Math.round(rating * 2) / 2;
  const fullStars = Math.floor(roundedRating);
  const hasHalfStar = roundedRating > fullStars;

  return (
    <>
      {range(fullStars).map((key) => (
        <Star pack="filled" key={key} className="size-5" />
      ))}
      {hasHalfStar ? <StarHalf pack="filled" className="size-5" /> : null}
      {range(5 - Math.ceil(roundedRating)).map((key) => (
        <Star key={key} className="size-5" />
      ))}
    </>
  );
};
