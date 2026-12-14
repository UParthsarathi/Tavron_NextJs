"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { DOCS } from "@/lib/firestore";

// Before one of the site's own documents opens (a link to a .pdf on this site), the visitor gives
// a name and a mobile number or email. That happens once: the browser remembers them, and later
// downloads start straight away. Every download is recorded in Firestore (leads/), which staff
// read on the admin's Enquiries tab; visitors can only add records, never read them
// (firestore.rules). The PDFs themselves stay public, so this asks rather than locks.

type Visitor = { name: string; contact: string };
const KEY = "tv-visitor";

export function DownloadGate() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [link, setLink] = useState<HTMLAnchorElement>();
  const [error, setError] = useState("");

  useEffect(() => {
    function click(e: MouseEvent) {
      const a = (e.target as Element).closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || a.origin !== location.origin || !/\.pdf$/i.test(a.pathname)) return;
      e.preventDefault();
      e.stopPropagation();
      const visitor = remembered();
      if (visitor) return download(a, visitor);
      setLink(a);
      setError("");
      dialog.current?.showModal();
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const visitor = { name: String(f.get("name")).trim(), contact: String(f.get("contact")).trim() };
    const digits = visitor.contact.replace(/\D/g, "").length;
    const phone = /^\+?[\d\s()-]+$/.test(visitor.contact) && digits >= 10 && digits <= 15;
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitor.contact);
    if (!visitor.name) return setError("Add your name.");
    if (!phone && !email) return setError("Add a mobile number (10 digits or more) or an email address.");
    dialog.current?.close();
    if (f.get("website") || !link) return; // the hidden field below: only bots fill it in
    try {
      localStorage.setItem(KEY, JSON.stringify(visitor));
    } catch {} // a private window: they are asked again next time
    download(link, visitor);
  }

  const size = link?.querySelector("small")?.textContent;
  return (
    <dialog
      ref={dialog}
      className="tv-gate"
      aria-labelledby="tv-gate-title"
      onClose={() => setLink(undefined)}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <form onSubmit={submit} noValidate>
        <h2 id="tv-gate-title">{link && title(link)}</h2>
        <p className="tv-gate__lead">
          {size && <>{size}. </>}Leave your name and a mobile number or email, and the file opens straight away.
        </p>
        <label>
          Name
          <input className="tv-input" name="name" autoComplete="name" maxLength={100} />
        </label>
        <label>
          Mobile or email
          <input className="tv-input" name="contact" maxLength={100} />
        </label>
        <input className="tv-gate__trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {error && <p className="tv-gate__error" role="alert">{error}</p>}
        <button className="tv-btn tv-btn--primary" type="submit">
          <i className="ri-download-2-line"></i> Download
        </button>
        <p className="tv-gate__note">We use these details only to follow up on this document.</p>
        <button type="button" className="tv-gate__close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <i className="ri-close-line"></i>
        </button>
      </form>
    </dialog>
  );
}

function remembered(): Visitor | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return typeof v?.name === "string" && typeof v?.contact === "string" ? v : null;
  } catch {
    return null;
  }
}

/** the document's name as the link shows it, without the "PDF, 1.8 MB" note some links carry */
function title(a: HTMLAnchorElement) {
  const own = [...a.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE).map((n) => n.textContent).join(" ");
  return (own.trim() || a.textContent?.trim() || a.pathname.split("/").pop()!).replace(/\s+/g, " ");
}

/** opens the document in a new tab, so this page stays open and the record below gets sent */
function download(a: HTMLAnchorElement, visitor: Visitor) {
  window.open(a.href, "_blank", "noopener");
  const text = (value: string, max: number) => ({ stringValue: value.slice(0, max) });
  fetch(`${DOCS}/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fields: {
        name: text(visitor.name, 100),
        contact: text(visitor.contact, 100),
        document: text(a.pathname.slice(1), 300), // as the site's links are written: downloads/x.pdf
        title: text(title(a), 200),
        page: text(location.pathname.slice(1), 300), // "" is the home page
        at: { integerValue: String(Date.now()) },
      },
    }),
  }).catch(() => {}); // a record that doesn't arrive never stops the download
}
