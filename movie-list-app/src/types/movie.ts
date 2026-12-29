export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
}

export interface Review {
  id: string;
  author: string;
  content: string;
  created_at: string;
  url: string;
  author_details?: {
    rating: number | null;
  };
}

export interface PersonalListMovie extends Movie {
  userRating?: number;
}

export interface MovieDetails extends Movie {
  runtime: number;
  tagline: string;
  genres: { id: number; name: string }[];
  credits: {
    cast: {
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
    }[];
  };
  videos: {
    results: {
      id: string;
      key: string;
      name: string;
      site: string;
      type: string;
    }[];
  };
  reviews: {
    results: Review[];
  };
}