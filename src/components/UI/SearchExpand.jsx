import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function SearchExpand() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  const q = searchParams.get("q") ?? "";

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  const onChange = (value) => {
    const p = new URLSearchParams(searchParams);
    if (!value) p.delete("q");
    else p.set("q", value);
    setSearchParams(p, { replace: true });
  };

  const clear = () => {
    const p = new URLSearchParams(searchParams);
    p.delete("q");
    setSearchParams(p, { replace: true });
    inputRef.current?.focus();
  };

  return (
    <div className={`ns-search ${open ? "open" : ""}`}>
      <button
        className="ns-icon-btn"
        type="button"
        aria-label="Search"
        onClick={() => setOpen((v) => !v)}
        title="Search"
      >
        🔍
      </button>

      <div className="ns-search-form" role="search">
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search shows or episodes"
          aria-label="Search shows or episodes"
        />

        {q ? (
          <button
            className="ns-clear-btn"
            type="button"
            onClick={clear}
            aria-label="Clear"
          >
            ✕
          </button>
        ) : null}
      </div>
    </div>
  );
}
