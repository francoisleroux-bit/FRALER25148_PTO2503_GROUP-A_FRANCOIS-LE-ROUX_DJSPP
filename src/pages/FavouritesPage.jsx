import ShowCard from "../components/Podcasts/ShowCard.jsx";
import EpisodeCard from "../components/Podcasts/EpisodeCard.jsx";
import { useFavourites } from "../context/FavouritesContext.jsx";

export default function FavouritesPage() {
  const { favouriteShows, favouriteEpisodes } = useFavourites();

  return (
    <div className="favPage">
      <h2 className="favH2">Favourites</h2>

      <div className="favGroup">
        <div className="favGroupTitle">
          Shows <span className="favGroupCount">({favouriteShows.length})</span>
        </div>

        {!favouriteShows.length ? (
          <div className="favEmpty">No favourite shows yet.</div>
        ) : (
          <div className="grid">
            {favouriteShows.map((show) => (
              <div key={show.id}>
                <ShowCard show={show} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="favGroup">
        <div className="favGroupTitle">
          Episodes{" "}
          <span className="favGroupCount">({favouriteEpisodes.length})</span>
        </div>

        {!favouriteEpisodes.length ? (
          <div className="favEmpty">No favourite episodes yet.</div>
        ) : (
          <div className="favEpList">
            {favouriteEpisodes.map((ep) => (
              <div key={ep.episodeId} className="favEpRow">
                <EpisodeCard episode={ep} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
