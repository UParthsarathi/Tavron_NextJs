"use client";

import { useState } from "react";
import s from "./Product.module.css";

/** fit "whole" is for diagrams and screens: shown entire in the 4:3 space instead of cropped to it */
export type Img = [src: string, width: number, height: number, alt: string, fit?: "whole"];
export type Item = { tab: string; name: string; text: string; img: Img; data?: [string, string][]; link?: [string, string] };

/** A plain row of tabs (sizes or models); the chosen one shows its photo, a sentence, its facts and a link. */
export function ModelPicker({ items, label }: { items: Item[]; label: string }) {
  const [i, setI] = useState(0);
  const m = items[i];
  const drawing = m.link?.[1].endsWith(".jpg");
  return (
    <div>
      {items.length > 1 && (
        <div className={s.tabs} role="radiogroup" aria-label={label}>
          {items.map((it, j) => (
            <button
              key={it.tab}
              type="button"
              role="radio"
              aria-checked={j === i}
              tabIndex={j === i ? 0 : -1}
              className={s.tab}
              onClick={() => setI(j)}
              onKeyDown={(e) => {
                const k = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                if (k) { e.preventDefault(); setI(Math.min(Math.max(j + k, 0), items.length - 1)); }
              }}
            >
              {it.tab}
            </button>
          ))}
        </div>
      )}
      <div className={s.result} aria-live="polite">
        <figure className={s.shot}>
          <img key={m.img[0]} src={m.img[0]} width={m.img[1]} height={m.img[2]} alt={m.img[3]} className={m.img[4] && s.whole} />
        </figure>
        <div>
          <h3 className={s.h3}>{m.name}</h3>
          <p className={s.p}>{m.text}</p>
          {m.data && (
            <dl className={s.dims}>
              {m.data.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          )}
          {m.link && (
            <a className={s.link} href={m.link[1]} {...(drawing ? { "data-lightbox": m.link[1], target: "_blank", rel: "noopener" } : {})}>{m.link[0]}</a>
          )}
        </div>
      </div>
    </div>
  );
}
