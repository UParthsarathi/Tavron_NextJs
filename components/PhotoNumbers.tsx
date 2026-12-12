"use client";

import { useEffect } from "react";
import numbers from "@/lib/photo-numbers.json";

// Review badges: numbers the photos on each page from 1, so the client can upload a replacement
// into that page's folder of the same number. lib/photo-numbers.json lists each page's photos in
// order: the ones you see, top to bottom, then the ones behind tabs and drawing links. Client logos
// are left out.
// To switch the badges off, remove <PhotoNumbers /> from app/layout.tsx.
//
// A badge never goes inside a photo's own markup, where the page's styles would reach it (a rule
// like ".glass span" or "li > span" restyles anything put there). It is its own element,
// <tv-photo-no>, styled inline from a clean slate, and sits in the nearest box that is already
// positioned, so nothing on the page is restyled or moved.

const pages = numbers as Record<string, string[]>;

// "/bulkCoolers.html" → "bulkCoolers", "/" and "/index.html" → "" (the home page)
function page() {
  return decodeURIComponent(location.pathname).replace(/^\//, "").replace(/\.html$/, "").replace(/^index$/, "");
}
const TAG = "tv-photo-no";
const LOOK =
  "all:initial;position:absolute;z-index:3;pointer-events:none;box-sizing:border-box;" +
  "min-width:34px;height:34px;padding:0 8px;border-radius:999px;display:grid;place-items:center;" +
  "background:#00AEEF;color:#0A1A2A;border:2px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.25);" +
  "font:700 15px/1 var(--f-display),sans-serif;";

// "…/news/assets/img/a%20b.jpg" → "assets/img/a b.jpg"
function key(url: string) {
  const i = url.indexOf("assets/img/");
  return i < 0 ? "" : decodeURIComponent(url.slice(i).split(/[?#"')]/)[0]);
}

/** the nearest ancestor that already positions absolute children */
function positioned(el: Element): HTMLElement {
  let p = el.parentElement;
  while (p && p !== document.body && getComputedStyle(p).position === "static") p = p.parentElement;
  return p ?? document.body;
}

function label() {
  for (const old of document.querySelectorAll(TAG)) old.remove();
  const list = pages[page()] ?? [];
  const num = (url: string) => list.indexOf(key(url)) + 1;
  const found: [HTMLElement, number][] = [];
  for (const img of document.querySelectorAll<HTMLImageElement>("main img, .tv-lightbox img")) {
    const n = num(img.getAttribute("src") ?? "");
    if (n) found.push([img, n]);
  }
  for (const el of document.querySelectorAll<HTMLElement>('[style*="background-image"]')) {
    const n = num(el.style.backgroundImage);
    if (n) found.push([el, n]);
  }
  // measure everything first, then insert, so adding a badge can't move what is measured next
  const places = found.flatMap(([el, n]) => {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return [];
    const host = el.tagName !== "IMG" && getComputedStyle(el).position !== "static" ? el : positioned(el);
    const h = host === document.body ? null : host.getBoundingClientRect();
    const top = h ? r.top - h.top - host.clientTop + host.scrollTop : r.top + scrollY;
    const left = h ? r.left - h.left - host.clientLeft + host.scrollLeft : r.left + scrollX;
    const gap = Math.max(12, 84 - (r.top + scrollY)); // a photo at the very top sits under the fixed header
    return [{ host, n, top: top + gap, left: left + 12 }];
  });
  for (const p of places) {
    const b = document.createElement(TAG);
    b.style.cssText = `${LOOK}top:${Math.round(p.top)}px;left:${Math.round(p.left)}px;`;
    b.textContent = String(p.n);
    p.host.appendChild(b);
  }
}

export function PhotoNumbers() {
  useEffect(() => {
    let t = 0;
    const soon = () => { clearTimeout(t); t = window.setTimeout(label, 120); };
    const ours = (n: Node) => n.nodeName === TAG.toUpperCase();
    // relabel when the page changes (tabs, lightbox), but not for our own badges
    const obs = new MutationObserver((list) => {
      if (!list.every((m) => [...m.addedNodes, ...m.removedNodes].every(ours))) soon();
    });
    label();
    obs.observe(document.body, { childList: true, subtree: true });
    addEventListener("resize", soon);
    document.addEventListener("load", soon, true); // a photo finished loading
    document.addEventListener("toggle", soon, true); // a <details> opened
    document.fonts?.ready.then(soon);
    return () => {
      obs.disconnect();
      clearTimeout(t);
      removeEventListener("resize", soon);
      document.removeEventListener("load", soon, true);
      document.removeEventListener("toggle", soon, true);
    };
  }, []);
  return null;
}
