"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "@phosphor-icons/react";
import AddToBag from "./AddToBag";
import type { RailJacket } from "@/lib/catalog";
import type { Photo } from "@/lib/images";

// The view name is the last part of the photo's alt text, e.g. "front" or "three-quarter".
const viewName = (p: Photo) => (p.alt.split(", ").pop() ?? "").replace(" view", "");

// A product dialog. It opens as a modal, so Escape, the close button and a click
// on the backdrop all close it, and focus stays inside it while it is open.
export default function JacketModal({ jacket, onClose }: { jacket: RailJacket; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<Photo>(jacket.front);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const price = jacket.price === null ? "Price to confirm" : `$${jacket.price}`;

  return (
    <dialog
      ref={ref}
      className="jmodal"
      aria-labelledby="jmodal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="jmodal__inner">
        <button type="button" className="jmodal__close" onClick={() => ref.current?.close()} aria-label="Close">
          <X size={20} aria-hidden="true" />
        </button>

        <div className="jmodal__media">
          <img
            className="jmodal__image"
            src={view.src}
            alt={view.alt}
            width={view.width}
            height={view.height}
            key={view.src}
          />
          <div className="jmodal__views" role="group" aria-label="Choose a view">
            {jacket.gallery.map((p) => (
              <button
                key={p.src}
                type="button"
                aria-pressed={p.src === view.src}
                onClick={() => setView(p)}
              >
                {viewName(p)}
              </button>
            ))}
          </div>
        </div>

        <div className="jmodal__info">
          <h2 id="jmodal-title">{jacket.name}</h2>
          <p className="jmodal__price">{price}</p>
          <p className="jmodal__summary">{jacket.summary}</p>
          <dl className="jmodal__specs">
            <dt>Length</dt>
            <dd>{jacket.details.length}</dd>
            <dt>Neck</dt>
            <dd>{jacket.details.neck}</dd>
            <dt>Front</dt>
            <dd>{jacket.details.front}</dd>
            <dt>Pockets</dt>
            <dd>{jacket.details.pockets}</dd>
            <dt>Quilting</dt>
            <dd>{jacket.details.quilting}</dd>
          </dl>
          <AddToBag slug={jacket.slug} name={jacket.name} colour={jacket.colour} sizes={jacket.sizes} />
        </div>
      </div>
    </dialog>
  );
}
