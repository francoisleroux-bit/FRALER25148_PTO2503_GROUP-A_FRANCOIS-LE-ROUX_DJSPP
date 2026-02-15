import { NavLink, useSearchParams } from "react-router-dom";
import SearchExpand from "./SearchExpand.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header() {
  const [searchParams, setSearchParams] = useSearchParams();

  // keep URL as source of truth
  const q = (searchParams.get("q") || "").trim();

  const setQ = (nextQ) => {
    const next = new URLSearchParams(searchParams);

    const clean = (nextQ || "").trim();
    if (clean) next.set("q", clean);
    else next.delete("q");

    setSearchParams(next);
  };

  return (
    <header className="ns-header">
      <div className="ns-header-inner">
        <div className="ns-brand" role="banner" aria-label="NoSkip">
          <span aria-hidden="true">🎙️</span>
          <span className="ns-brand-name">NoSkip</span>
        </div>

        <nav className="ns-nav" aria-label="Main navigation">
          <NavLink className="ns-link" to="/">
            Home
          </NavLink>
          <NavLink className="ns-link" to="/favourites">
            Favourites
          </NavLink>
        </nav>

        <div className="ns-actions">
          <SearchExpand value={q} onChange={setQ} />

          <NavLink
            className="ns-icon-btn"
            to="/favourites"
            aria-label="Favourites"
          >
            ♥
          </NavLink>

          <ThemeToggle />

          <div className="ns-avatar" aria-label="Profile">
            👤
          </div>
        </div>
      </div>
    </header>
  );
}
