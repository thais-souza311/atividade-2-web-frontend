"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createMovie, updateMovie } from "@/services/movie.service";
import { Movie } from "@/types/movie";
import "@/components/MovieForm/MovieForm.css";

interface MovieFormProps {
  movie?: Movie;
}

export default function MovieForm({ movie }: MovieFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(movie?.title ?? "");
  const [posterUrl, setPosterUrl] = useState(movie?.posterUrl ?? "");
  const [rating, setRating] = useState(String(movie?.rating ?? 0));
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      const payload = {
        title,
        posterUrl,
        rating: Number(rating),
      };

      if (movie) {
        await updateMovie(movie.id, payload);
      } else {
        await createMovie(payload);
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Não foi possível salvar o filme. Verifique se o backend está rodando.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="filme-form">
      <h1>{movie ? "Editar Filme" : "Novo Filme"}</h1>

      <div className="form-input">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Título"
          required
        />
      </div>

      <div className="form-input">
        <input
          value={posterUrl}
          onChange={(event) => setPosterUrl(event.target.value)}
          placeholder="URL Imagem"
          required
        />
      </div>

      <div className="form-input">
        <input
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={rating}
          onChange={(event) => setRating(event.target.value)}
          required
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" disabled={isSaving}>
        {isSaving ? "Salvando..." : "Salvar"}
      </button>
    </form>
  );
}
