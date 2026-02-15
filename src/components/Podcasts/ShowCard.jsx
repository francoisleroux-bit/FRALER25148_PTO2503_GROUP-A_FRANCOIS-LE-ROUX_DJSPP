import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useFavourites } from "../../context/FavouritesContext";
import HeartButton from "../UI/HeartButton.jsx";

function formatUpdated(value) {
  if (!value) return "";
  const d =
    typeof value === "number"
      ? new Date(value < 2_000_000_000 ? value * 1000 : value)
      : new Date(value);

  if (Number.isNaN(d.getTime())) return "";

  return d.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ShowCard({ show, genresById = {} }) {
  const nav = useNavigate();
  const { isShowFav, toggleShowFav } = useFavourites();

  const id = show?.id;
  const title = show?.title || "Podcast Title";
  const image = show?.image || "";
  const seasons = show?.seasons ?? show?.seasonCount ?? null;

  const updatedValue = show?.updated || show?.lastUpdated || show?.updatedAt;

  const updatedText = useMemo(() => {
    const formatted = formatUpdated(updatedValue);
    return formatted ? `Updated ${formatted}` : "";
  }, [updatedValue]);

  const genreNames = useMemo(() => {
    const names = show?.genreNames;
    if (Array.isArray(names) && names.length) return names.slice(0, 2);

    const objGenres = show?.genres;
    if (
      Array.isArray(objGenres) &&
      objGenres.length &&
      typeof objGenres[0] === "object"
    ) {
      return objGenres
        .map((g) => g?.name)
        .filter(Boolean)
        .slice(0, 2);
    }

    const ids = Array.isArray(show?.genres) ? show.genres : [];
    return ids
      .map((gid) => genresById[gid])
      .filter(Boolean)
      .slice(0, 2);
  }, [show, genresById]);

  const favOn = isShowFav ? isShowFav(id) : false;

  const onToggleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!toggleShowFav) return;

    toggleShowFav({
      id,
      title,
      image,
      seasons,
      updated: updatedValue,
      genres: show?.genres || [],
      genreNames: show?.genreNames || [],
    });
  };

  return (
    <div className="showCard">
      <HeartButton
        on={favOn}
        onClick={onToggleFav}
        ariaLabel={
          favOn ? "Remove show from favourites" : "Add show to favourites"
        }
        title={favOn ? "Remove from favourites" : "Add to favourites"}
      />

      <button
        type="button"
        className="showLink"
        onClick={() => nav(`/show/${id}`)}
        style={{ textAlign: "left" }}
      >
        <div className="showImage">
          {image ? (
            <img src={image} alt={title} loading="lazy" decoding="async" />
          ) : null}
        </div>

        <div className="showMeta">
          <h3 className="showTitleClamp">{title}</h3>

          {genreNames.length ? (
            <div className="showGenreRow">
              {genreNames.map((g) => (
                <span key={g} className="genrePill">
                  {g}
                </span>
              ))}
            </div>
          ) : null}

          <div className="showSeasonsRow">
            <span>{seasons ? `${seasons} seasons` : "— seasons"}</span>
          </div>

          {updatedText ? (
            <div className="showUpdated">{updatedText}</div>
          ) : null}
        </div>
      </button>
    </div>
  );
}
