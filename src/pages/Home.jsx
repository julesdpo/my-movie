import { useMemo, useState } from "react";
import MovieCard from "../components/MovieCard";
import { movies } from "../data/movies";
import { useFavorites } from "../data/storagefav";

export default function Home() {
  const [q, setQ] = useState("");
  const { isFav, toggle } = useFavorites();

  const filtered = useMemo(() => {
    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    const query = norm(q);
    return movies.filter((m) => !query || norm(m.title).includes(query));
  }, [q]);

  return (
    <section className="space-y-6">
      <header className="flex flex-col sm:flex-row items-stretch gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher un film (titre)…"
          className="w-full rounded-xl border px-4 py-2 outline-none focus:ring-2 focus:ring-gray-900"
        />
      </header>

      <p className="text-sm text-gray-600">
        {filtered.length} film{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
        {filtered.map((m) => (
          <MovieCard
            key={m.id}                         
            title={m.title}
            release_date={m.release_date}
            src={m.path}
            isFav={isFav(m.id)}
            onFav={() => toggle(m)}
          />
        ))}
      </div>
    </section>
  );
}
