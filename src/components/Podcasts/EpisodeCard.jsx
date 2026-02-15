import { useMemo } from "react";
import HeartButton from "../UI/HeartButton.jsx";
import { useFavourites } from "../../context/FavouritesContext.jsx";
import { useAudio } from "../../context/AudioContext.jsx";

function toAudioString(v) {
  if (!v) return "";
  if (typeof v === "string") return v;
  if (typeof v === "object") {
    if (typeof v.url === "string") return v.url;
    if (typeof v.src === "string") return v.src;
    if (typeof v.file === "string") return v.file;
  }
  return "";
}

function looksLikeAudioUrl(value) {
  if (typeof value !== "string") return false;
  const v = value.trim().toLowerCase();
  if (!/^https?:\/\//.test(v)) return false;
  return (
    v.includes(".mp3") ||
    v.includes(".m4a") ||
    v.includes(".aac") ||
    v.includes(".ogg") ||
    v.includes(".wav") ||
    v.includes("/audio") ||
    v.includes("podcast")
  );
}

function findAudioUrlDeep(value, depth = 0) {
  if (depth > 4 || value == null) return "";

  if (typeof value === "string") {
    return looksLikeAudioUrl(value) ? value.trim() : "";
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findAudioUrlDeep(item, depth + 1);
      if (found) return found;
    }
    return "";
  }

  if (typeof value === "object") {
    const likelyKeys = [
      "audioUrl",
      "audio",
      "enclosureUrl",
      "url",
      "file",
      "src",
      "streamUrl",
      "mediaUrl",
      "episodeUrl",
    ];

    for (const key of likelyKeys) {
      const found = findAudioUrlDeep(value[key], depth + 1);
      if (found) return found;
    }

    for (const key of Object.keys(value)) {
      const found = findAudioUrlDeep(value[key], depth + 1);
      if (found) return found;
    }
  }

  return "";
}

function resolveAudioUrl(episode) {
  const candidates = [
    episode?.audioUrl,
    episode?.audio,
    episode?.enclosureUrl,
    episode?.file,
    episode?.url,
    episode?.episodeUrl,
    episode?.mediaUrl,
    episode?.enclosure?.url,
    episode?.audioFile?.url,
  ];

  for (const candidate of candidates) {
    const value = toAudioString(candidate).trim();
    if (value) return value;
  }

  return findAudioUrlDeep(episode);
}

function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function buildEpisodeId({ episode, showId, seasonIndex, episodeIndex }) {
  const showScope = String(showId || "show");
  const seasonScope = String(seasonIndex || 0);
  const indexScope = String(episodeIndex ?? "");

  const direct =
    episode?.id ?? episode?.episodeId ?? episode?.guid ?? episode?.uuid;
  if (direct) {
    const num = episode?.episodeNumber ?? episode?.number ?? "";
    const title = episode?.title || episode?.episodeTitle || "";
    return `ep:${showScope}:${seasonScope}:${indexScope}:${String(
      direct
    )}:${String(num)}:${title}`;
  }

  const audio = resolveAudioUrl(episode);
  if (audio) return `audio:${showScope}:${seasonScope}:${indexScope}:${audio}`;

  const num = episode?.episodeNumber ?? episode?.number ?? "";
  const title = episode?.title || episode?.episodeTitle || "";
  return `fallback:${showScope}:${seasonScope}:${indexScope}:${String(
    num
  )}:${title}`;
}

export default function EpisodeCard({
  episode,
  show,
  seasonIndex = 0,
  season,
  episodeIndex = 0,
}) {
  const { isEpisodeFav, toggleEpisodeFav } = useFavourites();
  const { playEpisode } = useAudio();

  const showTitle = show?.title || episode?.showTitle || "Unknown Show";
  const showId = show?.id ?? episode?.showId ?? "";

  const title = episode?.title || episode?.episodeTitle || "Untitled Episode";
  const desc = episode?.description || episode?.summary || "";
  const audioUrl = resolveAudioUrl(episode);

  const showImage = show?.image || episode?.showImage || "";
  const seasonImage = season?.image || episode?.seasonImage || showImage;

  const episodeId = useMemo(
    () => buildEpisodeId({ episode, showId, seasonIndex, episodeIndex }),
    [episode, showId, seasonIndex, episodeIndex]
  );

  const favOn = isEpisodeFav ? isEpisodeFav(episodeId) : false;

  const metaLine = useMemo(() => {
    const epNo = episode?.episodeNumber ?? episode?.number ?? "";
    return epNo ? `Episode ${epNo}` : "";
  }, [episode]);

  const added = formatDate(
    episode?.addedAt || episode?.publishedAt || episode?.datePublished
  );

  const onToggleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();

    toggleEpisodeFav?.({
      episodeId,
      episodeTitle: title,
      audioUrl,

      showId: showId ? String(showId) : "",
      showTitle,
      showImage,
      seasonImage,
      seasonIndex: Number(seasonIndex || 0),

      episodeNumber: episode?.episodeNumber ?? episode?.number ?? null,
    });
  };

  const onPlay = () => {
    if (!audioUrl) return;
    playEpisode?.({
      id: episodeId,
      title,
      audioUrl,
      image: seasonImage || showImage || "",
      showTitle,
    });
  };

  return (
    <div className="epRow">
      <div className="epThumb">
        {seasonImage ? <img src={seasonImage} alt="" /> : <div />}
      </div>

      <div className="epInfo">
        <div className="epTitle">{title}</div>

        {metaLine ? <div className="epMetaLine">{metaLine}</div> : null}

        {desc ? <div className="epDesc">{desc}</div> : null}

        {added ? <div className="epAdded">Added on {added}</div> : null}
      </div>

      <div className="epActions">
        <HeartButton
          on={favOn}
          onClick={onToggleFav}
          ariaLabel={
            favOn
              ? "Remove episode from favourites"
              : "Add episode to favourites"
          }
          title={favOn ? "Remove from favourites" : "Add to favourites"}
          className="epHeartBtn"
        />

        <button type="button" className="epPlay" onClick={onPlay}>
          ▶ Play
        </button>
      </div>
    </div>
  );
}
