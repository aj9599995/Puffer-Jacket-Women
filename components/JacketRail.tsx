"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { RailJacket } from "@/lib/catalog";
import JacketModal from "./JacketModal";

// A horizontal rail of jackets on hangers. At rest each jacket shows its back;
// hovering (or keyboard focus) flips it to show the front. Selecting one opens
// its details, sizes, colour and the add to bag control.
export default function JacketRail({ jackets }: { jackets: RailJacket[] }) {
  const reduce = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="hangrail" role="region" aria-label="Puffer jackets on a rail">
        <div className="hangrail__track">
          <span className="hangrail__bar" aria-hidden="true" />
          <ul className="hangrail__list">
            {jackets.map((j, i) => (
              <motion.li
                key={j.slug}
                className="hangrail__item"
                initial={reduce ? false : { opacity: 0, y: -22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="hangrail__hang">
                  <Hanger />
                  <button
                    type="button"
                    className="hangrail__card"
                    onClick={() => setOpenIndex(i)}
                    aria-label={`Open ${j.name}`}
                  >
                    <span className="hangrail__flip">
                      <img
                        className="hangrail__face hangrail__face--back"
                        src={j.back.src}
                        alt=""
                        width={j.back.width}
                        height={j.back.height}
                        loading="lazy"
                      />
                      <img
                        className="hangrail__face hangrail__face--front"
                        src={j.front.src}
                        alt=""
                        width={j.front.width}
                        height={j.front.height}
                        loading="lazy"
                      />
                    </span>
                  </button>
                </div>
                <p className="hangrail__name">
                  <span>{j.name}</span>
                  <span className="hangrail__price">{j.price === null ? "Price to confirm" : `$${j.price}`}</span>
                </p>
              </motion.li>
            ))}
          </ul>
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

function Hanger() {
  return (
    <svg className="hangrail__hanger" viewBox="0 0 220 64" aria-hidden="true" focusable="false">
      <path d="M110 5 C110 -1 120 -1 120 5 C120 10 112 11 110 15 L110 22" />
      <path d="M110 22 L16 56 Q9 60 17 60 L203 60 Q211 60 204 56 Z" />
    </svg>
  );
}
