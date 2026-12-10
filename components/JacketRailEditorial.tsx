"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import type { RailJacket } from "@/lib/catalog";
import { swatchFor } from "@/lib/swatch";
import JacketModal from "./JacketModal";

// Editorial variant of the rail: large tinted panels with the cut-out photo
// floating in them. The photo tilts toward the pointer, hovering shows the back,
// and a progress line tracks the horizontal scroll.
export default function JacketRailEditorial({ jackets }: { jackets: RailJacket[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }

  function step(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <>
      <div className="erail">
        <div className="erail__head">
          <p className="erail__count">{String(jackets.length).padStart(2, "0")} styles on the rail</p>
          <div className="erail__controls">
            <button type="button" onClick={() => step(-1)} aria-label="Scroll left">
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Scroll right">
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul ref={trackRef} className="erail__track" onScroll={onScroll}>
          {jackets.map((j, i) => (
            <li key={j.slug} className="erail__item">
              <Panel jacket={j} index={i} onOpen={() => setOpenIndex(i)} />
            </li>
          ))}
        </ul>

        <div className="erail__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }} />
        </div>
      </div>

      {openIndex !== null && (
        <JacketModal
          jackets={jackets}
          index={openIndex}
          onIndex={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}

function Panel({ jacket, index, onOpen }: { jacket: RailJacket; index: number; onOpen: () => void }) {
  const [hover, setHover] = useState(false);

  // Tilt the photo toward the pointer. CSS variables keep this off React state.
  function onMove(e: PointerEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--tx", `${(x * 14).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ty", `${(-y * 10).toFixed(2)}deg`);
  }

  function onLeave(e: PointerEvent<HTMLButtonElement>) {
    setHover(false);
    e.currentTarget.style.setProperty("--tx", "0deg");
    e.currentTarget.style.setProperty("--ty", "0deg");
  }

  const photo = hover ? jacket.back : jacket.front;
  const price = jacket.price === null ? "Price to confirm" : `$${jacket.price}`;

  return (
    <button
      type="button"
      className="erail__panel"
      style={{ ["--tint" as string]: swatchFor(jacket.colour) }}
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={onLeave}
      aria-label={`Open ${jacket.name}`}
    >
      <span className="erail__index">{String(index + 1).padStart(2, "0")}</span>
      <span className="erail__photo">
        <img src={photo.src} alt="" width={photo.width} height={photo.height} loading="lazy" />
      </span>
      <span className="erail__meta">
        <span className="erail__name">{jacket.name}</span>
        <span className="erail__price">{price}</span>
      </span>
    </button>
  );
}
