import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "fav_movies";

export function useFavorites() {
  // On stocke les objets { id, title, release_date, path } pour pouvoir afficher la page Fav
  const [favs, setFavs] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
  }, [favs]);

  const idSet = useMemo(() => new Set(favs.map((m) => m.id)), [favs]);
  const isFav = (id) => idSet.has(id);

  const add = (movie) => {
    setFavs((prev) => (idSet.has(movie.id) ? prev : [...prev, movie]));
  };

  const remove = (id) => {
    setFavs((prev) => prev.filter((m) => m.id !== id));
  };

  const toggle = (movie) => (isFav(movie.id) ? remove(movie.id) : add(movie));

  const clear = () => setFavs([]);

  return { favs, isFav, add, remove, toggle, clear };
}
