import { useEffect, useRef } from "react";
import { useAudio } from "../../context/AudioContext";

function formatTime(sec = 0) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export default function GlobalPlayer() {
  const {
    setAudioElement,
    current,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    seekTo,
    closePlayer,
  } = useAudio();
  const audioRef = useRef(null);

  useEffect(() => {
    const el = audioRef.current || null;
    setAudioElement(el);
    return () => setAudioElement(null);
  }, [setAudioElement]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el || !current?.audioUrl) return;
    if (el.getAttribute("src") !== current.audioUrl) {
      el.src = current.audioUrl;
    }
  }, [current]);

  return (
    <>
      <audio ref={audioRef} preload="metadata" />
      <footer
        className={`ns-player ${current ? "open" : "hidden"}`}
        role="contentinfo"
      >
        <div className="ns-player-left">
          <div className="ns-player-cover">
            {current?.image ? (
              <img src={current.image} alt="" />
            ) : (
              <div className="ns-cover-fallback" />
            )}
          </div>

          <div className="ns-player-meta">
            <div className="ns-player-title">{current?.title || ""}</div>
            <div className="ns-player-sub">{current?.showTitle || ""}</div>
          </div>
        </div>
        <div className="ns-player-mid">
          <div className="ns-player-controls">
            <button
              type="button"
              className="ns-player-play"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? "❚❚" : "▶"}
            </button>

            <div className="ns-player-time">{formatTime(currentTime)}</div>

            <input
              className="ns-player-range"
              type="range"
              min="0"
              max={duration || 0}
              value={Math.min(currentTime || 0, duration || 0)}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Seek playback"
            />

            <div className="ns-player-time">{formatTime(duration)}</div>
          </div>

          <button
            className="ns-close-btn"
            onClick={closePlayer}
            aria-label="Close player"
            title="Close"
            type="button"
          >
            ✕
          </button>
        </div>
      </footer>
    </>
  );
}
