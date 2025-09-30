export default function MovieCard({ title, release_date, src, isFav = false, onFav }) {
  const year = new Date(release_date).getFullYear();

  const onErr = (e) => {
    e.currentTarget.src = "";
  };

  return (
    <article className="group overflow-hidden rounded-2xl border bg-white shadow-sm hover:shadow-md transition">
      <div className="relative aspect-[2/3] bg-gray-100">
        <img
          src={src}
          alt={title}
          onError={onErr}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        {onFav && (
          <button
            onClick={onFav}
            className={`absolute top-2 right-2 rounded-full px-3 py-1 text-sm font-medium
              ${isFav ? "bg-yellow-400 text-black" : "bg-black/70 text-white"}
              hover:opacity-90 transition`}
            aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
            title={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            ★
          </button>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold leading-tight line-clamp-2">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">{year}</p>
      </div>
    </article>
  );
}
