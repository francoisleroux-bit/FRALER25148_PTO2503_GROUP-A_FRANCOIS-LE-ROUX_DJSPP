import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const AudioContext = createContext(null);

const TRACK_KEY = "noskip_current_track";
const PROGRESS_KEY = "noskip_progress_map";

function safeJSONParse(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const [audioElement, setAudioElementState] = useState(null);

  const [current, setCurrent] = useState(() =>
    safeJSONParse(localStorage.getItem(TRACK_KEY), null)
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [pendingSeek, setPendingSeek] = useState(null);
  const [pendingAutoPlay, setPendingAutoPlay] = useState(false);

  const [progressMap, setProgressMap] = useState(() =>
    safeJSONParse(localStorage.getItem(PROGRESS_KEY), {})
  );

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progressMap));
  }, [progressMap]);

  useEffect(() => {
    localStorage.setItem(TRACK_KEY, JSON.stringify(current));
  }, [current]);

  useEffect(() => {
    const el = audioElement || audioRef.current;
    if (!el) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onLoaded = () => {
      setDuration(el.duration || 0);
      if (typeof pendingSeek === "number") {
        el.currentTime = Math.max(
          0,
          Math.min(pendingSeek, el.duration || pendingSeek)
        );
        setPendingSeek(null);
      }
    };

    const onTimeUpdate = () => {
      const t = el.currentTime || 0;
      setCurrentTime(t);

      if (current?.id) {
        setProgressMap((prev) => ({
          ...(prev || {}),
          [current.id]: {
            time: t,
            duration: el.duration || prev?.[current.id]?.duration || 0,
            updatedAt: Date.now(),
            finished: el.duration ? t >= el.duration - 1 : false,
          },
        }));
      }
    };

    const onEnded = () => {
      setIsPlaying(false);
      if (current?.id) {
        setProgressMap((prev) => ({
          ...(prev || {}),
          [current.id]: {
            ...(prev?.[current.id] || {}),
            time: el.duration || 0,
            duration: el.duration || prev?.[current.id]?.duration || 0,
            updatedAt: Date.now(),
            finished: true,
          },
        }));
      }
    };

    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("loadedmetadata", onLoaded);
    el.addEventListener("timeupdate", onTimeUpdate);
    el.addEventListener("ended", onEnded);

    return () => {
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("loadedmetadata", onLoaded);
      el.removeEventListener("timeupdate", onTimeUpdate);
      el.removeEventListener("ended", onEnded);
    };
  }, [audioElement, current, pendingSeek]);

  useEffect(() => {
    const el = audioElement || audioRef.current;
    if (!el || !pendingAutoPlay || !current?.audioUrl) return;

    const run = async () => {
      try {
        if (el.src !== current.audioUrl) {
          el.src = current.audioUrl;
        }
        await el.play();
      } catch {
        // Browser autoplay policies can still block this in some cases.
      } finally {
        setPendingAutoPlay(false);
      }
    };

    run();
  }, [audioElement, current, pendingAutoPlay]);

  const setAudioElement = useCallback((el) => {
    audioRef.current = el || null;
    setAudioElementState(el || null);
  }, []);

  const playEpisode = async (episode) => {
    // episode: { id, title, showTitle, image, audioUrl }
    const audioUrl = episode?.audioUrl;
    if (!audioUrl) return;

    const el = audioRef.current;

    const stableId = String(episode?.id || audioUrl); // ✅ always stable
    const next = { ...episode, id: stableId };

    const isSame = current?.id && next.id === current.id;

    if (!isSame) {
      setCurrent(next);
      const saved = progressMap?.[next.id]?.time;
      if (!el) {
        setPendingSeek(typeof saved === "number" ? saved : 0);
        setPendingAutoPlay(true);
        return;
      }

      el.pause();
      el.src = audioUrl;
      el.currentTime = typeof saved === "number" ? saved : 0;
    }

    if (!el) {
      setPendingAutoPlay(true);
      return;
    }

    try {
      await el.play();
    } catch {}
  };

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;

    if (el.paused) {
      try {
        await el.play();
      } catch {}
    } else {
      el.pause();
    }
  };

  const seekTo = (time) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(Number(time) || 0, el.duration || 0));
  };

  const closePlayer = () => {
    const el = audioRef.current;
    if (el) {
      el.pause();
      el.removeAttribute("src");
      el.load();
    }
    setIsPlaying(false);
    setDuration(0);
    setCurrentTime(0);
    setPendingAutoPlay(false);
    setPendingSeek(null);
    setCurrent(null);
  };

  const value = useMemo(
    () => ({
      audioRef,
      setAudioElement,
      current,
      isPlaying,
      duration,
      currentTime,
      playEpisode,
      togglePlay,
      seekTo,
      closePlayer,
    }),
    [setAudioElement, current, isPlaying, duration, currentTime]
  );

  return (
    <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used inside AudioProvider");
  return ctx;
}
