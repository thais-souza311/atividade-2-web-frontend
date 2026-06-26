export interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  rating: number;
  createdAt: string;
}

export interface CreateMovieDTO {
  title: string;
  posterUrl: string;
  rating: number;
}

export interface UpdateMovieDTO {
  title: string;
  posterUrl: string;
  rating: number;
}
