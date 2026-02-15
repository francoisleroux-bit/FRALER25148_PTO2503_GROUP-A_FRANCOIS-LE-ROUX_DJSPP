import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { getPreviews } from "../api/podcastApi.js";
import { GENRE_TITLES } from "../data.js";

import Loading from "../components/UI/Loading.jsx";
import ErrorMessage from "../components/UI/Error.jsx";
import ShowCard from "../components/Podcasts/ShowCard.jsx";

function RecommendedCarousel({ recommended = [], genresById = {} }) {
  const items = useMemo(() => {
    const arr = [...recommended];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 12);
  }, [recommended]);
  const [centerIndex, setCenterIndex] = useState(0);

  useEffect(() => {
    setCenterIndex(0);
  }, [items.length]);

  const at = (idx) => {
    if (!items.length) return null;
    const wrapped = (idx + items.length) % items.length;
    return items[wrapped];
  };

  const move = (dir) => {
    if (!items.length) return;
    setCenterIndex((prev) => (prev + dir + items.length) % items.length);
  };

  if (items.length === 0) return null;

  const slots = [
    { offset: -2, kind: "isEdge" },
    { offset: -1, kind: "isSide" },
    { offset: 0, kind: "isCenter" },
    { offset: 1, kind: "isSide" },
    { offset: 2, kind: "isEdge" },
  ].map(({ offset, kind }) => ({
    item: at(centerIndex + offset),
    kind,
    key: `${at(centerIndex + offset)?.id || "slot"}-${kind}-${centerIndex}`,
  }));

  return (
    <div className="carouselWrap">
      <button
        className="carouselArrow carouselArrowLeft"
        onClick={() => move(-1)}
        aria-label="Previous recommended shows"
        type="button"
      >
        ‹
      </button>

      <div className="carouselStage">
        {slots.map(({ item, kind, key }) => (
          <div key={key} className={`carouselSlot ${kind}`}>
            <ShowCard show={item} genresById={genresById} />
          </div>
        ))}
      </div>

      <button
        className="carouselArrow carouselArrowRight"
        onClick={() => move(1)}
        aria-label="Next recommended shows"
        type="button"
      >
        ›
      </button>
    </div>
  );
}

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = (searchParams.get("q") || "").trim();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [shows, setShows] = useState([]);

  const [genre, setGenre] = useState("all");
  const [sort, setSort] = useState("recent"); // recent; az | za

  const genresById = GENRE_TITLES;

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");

    getPreviews()
      .then((data) => {
        if (!alive) return;
        const arr = Array.isArray(data) ? data : data?.shows || [];
        setShows(arr);
      })
      .catch((e) => {
        if (!alive) return;
        setError(e?.message || "Failed to load shows.");
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  const allGenres = useMemo(() => {
    const set = new Set();
    shows.forEach((s) => (s.genres || []).forEach((g) => set.add(g)));
    return Array.from(set).sort((a, b) => a - b);
  }, [shows]);

  const recommended = useMemo(() => shows.slice(0, 24), [shows]);

  const filtered = useMemo(() => {
    let arr = [...shows];

    if (q) {
      const qq = q.toLowerCase();
      arr = arr.filter((s) => (s.title || "").toLowerCase().includes(qq));
    }

    if (genre !== "all") {
      const g = Number(genre);
      arr = arr.filter((s) => (s.genres || []).includes(g));
    }

    if (sort === "az") {
      arr.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    } else if (sort === "za") {
      arr.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
    } else {
      arr.sort((a, b) => Number(b.updated || 0) - Number(a.updated || 0));
    }

    return arr;
  }, [shows, q, genre, sort]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <h2 className="homeSectionTitle">Recommended Shows</h2>
      <RecommendedCarousel recommended={recommended} genresById={genresById} />

      <div className="homeControlsRow">
        <div className="homeControlGroup">
          <div className="homeControlLabel">Filter by:</div>
          <select
            className="homeControlSelect"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="all">All Genres</option>
            {allGenres.map((g) => (
              <option key={g} value={g}>
                {genresById[g] || `Genre ${g}`}
              </option>
            ))}
          </select>
        </div>

        <div className="homeControlGroup">
          <div className="homeControlLabel">Sort:</div>
          <select
            className="homeControlSelect"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recent">Recently Updated</option>
            <option value="az">A–Z</option>
            <option value="za">Z–A</option>
          </select>
        </div>

        {q ? (
          <button
            type="button"
            className="homeControlBtn"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete("q");
              setSearchParams(next);
            }}
          >
            Clear search
          </button>
        ) : null}
      </div>

      <div className="grid">
        {filtered.map((s) => (
          <ShowCard key={s.id} show={s} genresById={genresById} />
        ))}
      </div>
    </div>
  );
}
