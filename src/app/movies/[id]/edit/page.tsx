import MovieForm from "@/components/MovieForm/MovieForm";
import { getMovie } from "@/services/movie.service";

interface EditMoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditMoviePage({ params }: EditMoviePageProps) {
  const { id } = await params;
  const movie = await getMovie(id);

  return (
    <>
      <MovieForm movie={movie} />
    </>
  );
}
