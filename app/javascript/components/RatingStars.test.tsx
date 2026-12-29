import { Star, StarHalf } from "@boxicons/react";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { RatingStars } from "$app/components/RatingStars";

const fullStar = renderToStaticMarkup(<Star pack="filled" className="size-5" />);
const halfStar = renderToStaticMarkup(<StarHalf pack="filled" className="size-5" />);
const emptyStar = renderToStaticMarkup(<Star className="size-5" />);

describe("RatingStars", () => {
  it.each([
    { rating: 1, full: 1, half: 0, empty: 4 },
    { rating: 3.5, full: 3, half: 1, empty: 1 },
    { rating: 4, full: 4, half: 0, empty: 1 },
    { rating: 4.2, full: 4, half: 0, empty: 1 },
    { rating: 4.3, full: 4, half: 1, empty: 0 },
    { rating: 4.5, full: 4, half: 1, empty: 0 },
    { rating: 4.7, full: 4, half: 1, empty: 0 },
    { rating: 4.8, full: 5, half: 0, empty: 0 },
    { rating: 5, full: 5, half: 0, empty: 0 },
  ])("rounds $rating to the nearest half star", ({ rating, full, half, empty }) => {
    expect(renderToStaticMarkup(<RatingStars rating={rating} />)).toBe(
      fullStar.repeat(full) + halfStar.repeat(half) + emptyStar.repeat(empty),
    );
  });
});
