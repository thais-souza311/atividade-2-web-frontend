import Link from "next/link";
import { Movie } from "@/types/movie";
import "@/components/MovieCard/MovieCard.css";

interface MovieCardProps {
  movie: Movie;
  onDelete: (id: number) => void;
}

export default function MovieCard({ movie, onDelete }: MovieCardProps) {
  return (
    <div className="card">
      <img src={movie.posterUrl} alt={movie.title} className="card-img" />

      <h2>{movie.title}</h2>

      <p>⭐ {movie.rating}</p>

      <div className="btn-acoes">
        <Link href={`/movies/${movie.id}/edit`}>Editar</Link>

        <button onClick={() => onDelete(movie.id)}>Excluir</button>
      </div>
    </div>
  );
}
