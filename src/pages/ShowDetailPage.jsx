import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { fetchShowDetails } from "../api/podcastApi.js";
import { GENRE_TITLES } from "../data.js";

import SeasonPicker from "../components/Podcasts/SeasonPicker.jsx";
import EpisodeCard from "../components/Podcasts/EpisodeCard.jsx";
import Loading from "../components/UI/Loading.jsx";
import Error from "../components/UI/Error.jsx";

export default function ShowDetailPage() {
  const nav = useNavigate();
  const { id } = useParams();

  const [show, setShow] = useState(null);
  const [seasonIndex, setSeasonIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [bioExpanded, setBioExpanded] = useState(false);

  useEffect(() => {
    let alive = true;

    async function run() {
      try {
        setLoading(true);
        setErr("");

        const details = await fetchShowDetails(id);
        if (!alive) return;

        setShow(details);
        setSeasonIndex(0);
      } catch (e) {
        if (!alive) return;
        setErr(e?.message || "Failed to load show");
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    run();
    return () => {
      alive = false;
    };
  }, [id]);

  const seasons = Array.isArray(show?.seasons) ? show.seasons : [];
  const currentSeason = seasons[seasonIndex] || null;
  const episodes = Array.isArray(currentSeason?.episodes)
    ? currentSeason.episodes
    : [];

  const safeDesc = show?.description || show?.summary || "";
  const showBio = useMemo(
    () => (typeof safeDesc === "string" ? safeDesc : ""),
    [safeDesc]
  );

  const genreTitles = useMemo(() => {
    const raw = Array.isArray(show?.genres) ? show.genres : [];
    if (raw.length === 0) return [];

    if (typeof raw[0] === "object") {
      return raw.map((g) => g?.title || g?.name).filter(Boolean);
    }

    return raw.map((gid) => GENRE_TITLES?.[gid]).filter(Boolean);
  }, [show]);

  if (loading) return <Loading />;
  if (err) return <Error message={err} />;
  if (!show) return <Error message="Show not found." />;

  const cover = show?.image || "";
  const title = show?.title || "Show";
  const updated = show?.updated;

  const seasonCover = currentSeason?.image || cover || "";

  return (
    <div className="detailPage">
      <div className="detailBackRow">
        <button type="button" className="backBtn" onClick={() => nav(-1)}>
          ← Back
        </button>
      </div>

      <div className="heroCard">
        <div className="heroCover">
          {cover ? <img src={cover} alt={title} /> : null}
        </div>

        <div>
          <h1 className="heroTitle">{title}</h1>

          <div className={`heroBio ${bioExpanded ? "open" : ""}`}>
            <p className="heroDesc">{showBio}</p>
            {!bioExpanded && <div className="bioFade" />}

            {showBio?.length > 140 ? (
              <button
                type="button"
                className="readMoreBtn"
                onClick={() => setBioExpanded((v) => !v)}
              >
                {bioExpanded ? "Read less" : "Read more"}
              </button>
            ) : null}
          </div>

          <div className="heroMetaGrid">
            <div className="heroMetaItem">
              <div className="heroLabel">Genres</div>
              <div className="heroValue">{genreTitles.join(", ") || "—"}</div>
            </div>

            <div className="heroMetaItem">
              <div className="heroLabel">Last Updated</div>
              <div className="heroValue">
                {updated
                  ? new Date(updated).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "—"}
              </div>
            </div>

            <div className="heroMetaItem">
              <div className="heroLabel">Total Seasons</div>
              <div className="heroValue">{seasons.length || "—"}</div>
            </div>

            <div className="heroMetaItem">
              <div className="heroLabel">Total Episodes</div>
              <div className="heroValue">
                {seasons.reduce(
                  (sum, s) => sum + (s?.episodes?.length || 0),
                  0
                ) || "—"}
              </div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="homeSectionTitle">Current Season</h2>

      <div className="seasonBar">
        <div className="seasonMiniCover">
          {seasonCover ? <img src={seasonCover} alt="" /> : null}
        </div>

        <SeasonPicker
          seasons={seasons}
          value={seasonIndex}
          onChange={(idx) => setSeasonIndex(idx)}
        />
      </div>

      <div className="episodesList">
        {episodes.map((ep, idx) => (
          <EpisodeCard
            key={
              ep?.id ?? ep?.episodeId ?? ep?.guid ?? ep?.audioUrl ?? `ep-${idx}`
            }
            episode={ep}
            show={show}
            seasonIndex={seasonIndex}
            episodeIndex={idx}
            season={seasons?.[seasonIndex]}
          />
        ))}
      </div>
    </div>
  );
}
