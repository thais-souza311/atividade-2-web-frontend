import { CreateMovieDTO, Movie, UpdateMovieDTO } from "@/types/movie";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch(`${API_URL}/movies`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Não foi possível carregar os filmes.");
  }

  return response.json();
}

export async function getMovie(id: string): Promise<Movie> {
  const response = await fetch(`${API_URL}/movies/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Não foi possível carregar o filme.");
  }

  return response.json();
}

export async function createMovie(movie: CreateMovieDTO): Promise<Movie> {
  const response = await fetch(`${API_URL}/movies`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movie),
  });

  if (!response.ok) {
    throw new Error("Não foi possível criar o filme.");
  }

  return response.json();
}

export async function updateMovie(
  id: number,
  movie: UpdateMovieDTO
): Promise<Movie> {
  const response = await fetch(`${API_URL}/movies/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movie),
  });

  if (!response.ok) {
    throw new Error("Não foi possível atualizar o filme.");
  }

  return response.json();
}

export async function deleteMovie(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/movies/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Não foi possível excluir o filme.");
  }
}
