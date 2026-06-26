import MoviesGrid from "@/components/MoviesGrid/MoviesGrid";
import { getMovies } from "@/services/movie.service";
import Link from "next/link";
import styles from "@/app/page.module.css";

export default async function Home() {
  const movies = await getMovies();

  return (
    <main className={styles.home}>
      <header className={styles.homeHeader}>
        <div>
          <h1> 🎬 Filmes</h1>
          <p>Gerencie seus filmes</p>
        </div>

        <Link href="/movies/create" className={styles.btnAdd}>
          + Adicionar Filme
        </Link>
      </header>

      <MoviesGrid movies={movies} />
    </main>
  );
}
