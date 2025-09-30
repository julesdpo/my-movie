import MovieCard from "../components/MovieCard";
import { useFavorites } from "../data/storagefav";

export default function Fav() {
  const { favs, isFav, toggle, clear } = useFavorites();

  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Mes favoris</h1>
        {favs.length > 0 && (
          <button
            onClick={clear}
            className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
          >
            Vider
          </button>
        )}
      </header>

      {favs.length === 0 ? (
        <p className="text-gray-600">Aucun favori pour l’instant.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {favs.map((m) => (
            <MovieCard
              key={m.id}
              title={m.title}
              release_date={m.release_date}
              src={`/posters/${m.path}`}
              isFav={isFav(m.path)}
              onFav={() => toggle(m)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
