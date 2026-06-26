"use client";

import { useRouter } from "next/navigation";
import MovieCard from "@/components/MovieCard/MovieCard";
import { deleteMovie } from "@/services/movie.service";
import { Movie } from "@/types/movie";
import "@/components/MoviesGrid/MovieGrid.css";

interface MoviesGridProps {
  movies: Movie[];
}

export default function MoviesGrid({ movies }: MoviesGridProps) {
  const router = useRouter();

  async function handleDelete(id: number) {
    const shouldDelete = window.confirm("Deseja excluir este filme?");

    if (!shouldDelete) {
      return;
    }

    await deleteMovie(id);
    router.refresh();
  }

  const moviesMap = movies.map((movie) => {
    return (
      <MovieCard key={movie.id} movie={movie} onDelete={handleDelete} />
    );
  });

  return <div className="grid">{moviesMap}</div>;
}
