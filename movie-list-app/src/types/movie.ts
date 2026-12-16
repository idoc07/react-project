export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

export interface Review {
  id: string;
  author: string;
  content: string;
  created_at: string;
  url: string;
}

export interface PersonalListMovie extends Movie {
  userRating?: number;
}