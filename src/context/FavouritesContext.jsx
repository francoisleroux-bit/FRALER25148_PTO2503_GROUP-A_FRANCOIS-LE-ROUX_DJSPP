import { createContext, useContext, useEffect, useMemo, useState } from "react";

const FavouritesContext = createContext(null);

const LS_SHOWS = "noskip:favShows:v1";
const LS_EPISODES = "noskip:favEpisodes:v1";

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeLS(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function FavouritesProvider({ children }) {
  const [favShows, setFavShows] = useState(() => readLS(LS_SHOWS, {}));
  const [favEpisodes, setFavEpisodes] = useState(() => readLS(LS_EPISODES, {}));

  useEffect(() => writeLS(LS_SHOWS, favShows), [favShows]);
  useEffect(() => writeLS(LS_EPISODES, favEpisodes), [favEpisodes]);

  // ---------- SHOWS ---------- //
  const isShowFav = (showId) => !!favShows?.[String(showId)];

  const toggleShowFav = (show) => {
    if (!show?.id) return;
    const id = String(show.id);

    setFavShows((prev) => {
      const next = { ...(prev || {}) };

      if (next[id]) {
        delete next[id];
        return next;
      }

      next[id] = {
        id,
        title: show.title || "Untitled",
        image: show.image || "",
        genres: show.genres || [],
        seasons: show.seasons ?? show.seasonCount ?? null,
        updated: show.updated ?? null,
        addedAt: Date.now(),
      };
      return next;
    });
  };

  const favouriteShows = useMemo(() => {
    const arr = Object.values(favShows || {});
    // newest first //
    arr.sort((a, b) => Number(b.addedAt || 0) - Number(a.addedAt || 0));
    return arr;
  }, [favShows]);

  // ---------- EPISODES ---------- //
  const isEpisodeFav = (episodeId) => !!favEpisodes?.[String(episodeId)];

  const toggleEpisodeFav = (payload) => {
    if (!payload?.episodeId) return;
    const id = String(payload.episodeId);

    setFavEpisodes((prev) => {
      const next = { ...(prev || {}) };

      if (next[id]) {
        delete next[id];
        return next;
      }

      next[id] = {
        episodeId: id,
        episodeTitle: payload.episodeTitle || "Untitled Episode",
        audioUrl: payload.audioUrl || "",

        showId: payload.showId ? String(payload.showId) : "",
        showTitle: payload.showTitle || "Unknown Show",
        showImage: payload.showImage || "",
        seasonImage: payload.seasonImage || "",
        seasonIndex: Number(payload.seasonIndex || 0),

        addedAt: Date.now(),
      };

      return next;
    });
  };

  const favouriteEpisodes = useMemo(() => {
    const arr = Object.values(favEpisodes || {});
    arr.sort((a, b) => Number(b.addedAt || 0) - Number(a.addedAt || 0));
    return arr;
  }, [favEpisodes]);

  const value = {
    // shows //
    favouriteShows,
    isShowFav,
    toggleShowFav,

    // episodes //
    favouriteEpisodes,
    isEpisodeFav,
    toggleEpisodeFav,
  };

  return (
    <FavouritesContext.Provider value={value}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx)
    throw new Error("useFavourites must be used inside FavouritesProvider");
  return ctx;
}
