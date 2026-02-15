import { useEffect, useMemo, useRef } from "react";
import ShowCard from "./ShowCard";

export default function RecommendedCarousel({ items }) {
  const scrollerRef = useRef(null);

  // Create "loop illusion": [items][items][items] //
  const tripled = useMemo(() => {
    const base = Array.isArray(items) ? items : [];
    return [...base, ...base, ...base];
  }, [items]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    // Start in the middle set //
    const oneThird = el.scrollWidth / 3;
    el.scrollLeft = oneThird;

    function onScroll() {
      const oneThird = el.scrollWidth / 3;

      if (el.scrollLeft < oneThird * 0.35) {
        el.scrollLeft += oneThird;
      }

      if (el.scrollLeft > oneThird * 1.65) {
        el.scrollLeft -= oneThird;
      }
    }

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [tripled.length]);

  const nudge = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  return (
    <div className="carouselWrap">
      <button
        className="carouselBtn"
        onClick={() => nudge(-1)}
        aria-label="Previous"
      >
        ‹
      </button>

      <div ref={scrollerRef} className="carouselScroller">
        {tripled.map((s, idx) => (
          <div className="carouselItem" key={`${s.id}-${idx}`}>
            <ShowCard show={s} compact />
          </div>
        ))}
      </div>

      <button
        className="carouselBtn"
        onClick={() => nudge(1)}
        aria-label="Next"
      >
        ›
      </button>
    </div>
  );
}
