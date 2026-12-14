"use client";

import { useCallback, useEffect, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import { collection, deleteDoc, doc, getDoc, getDocs, limit, orderBy, query, setDoc, type QueryConstraint } from "firebase/firestore";
import { ref, uploadBytes } from "firebase/storage";
import { auth, db, OWNER, storage } from "@/lib/firebase";
import { formatDate, type NewsItem } from "@/lib/news";
import type { Video } from "@/lib/videos";
import { youtubeId } from "@/lib/youtube";
import s from "./Admin.module.css";

// The admin: sign in with Google, then write news, add videos, see who downloaded documents and
// (the owner only) keep the staff list. It talks to Firebase straight from the browser. Nothing in
// this file is what keeps strangers out: firestore.rules and storage.rules do that, on Google's side.

type Draft = NewsItem & { published: boolean };
type Clip = Video & { id: string };
/** what a visitor left before a document downloaded (components/DownloadGate.tsx) */
type Lead = { name: string; contact: string; document: string; title: string; page: string; at: number };
/** called after a change is stored, with a sentence to show */
type Saved = (note: string) => Promise<void>;

export function Admin() {
  const [user, setUser] = useState<User | null>(); // undefined until Firebase has looked for a session
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  if (user === undefined)
    return (
      <Panel title="Website admin">
        <p>Checking who is signed in…</p>
      </Panel>
    );
  if (!user)
    return (
      <Panel title="Website admin">
        <p>Write news, add videos and see who downloaded brochures. Sign in with your Tavron Google account.</p>
        <GoogleButton label="Sign in with Google" />
      </Panel>
    );
  return <Desk user={user} key={user.uid} />;
}

/** the screens before the desk: the logo and a short message in the middle of the page */
function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className={s.gate}>
      <div className={s.panel}>
        <img src="assets/img/logo.png" alt="Tavron Engineers" />
        <h1>{title}</h1>
        {children}
      </div>
      <a className={s.home} href="index.html">Back to the website</a>
    </main>
  );
}

/** opens Google's account chooser in a popup. Signing in while signed in swaps the account. */
function GoogleButton({ label }: { label: string }) {
  const [error, setError] = useState("");
  function signIn() {
    setError("");
    const google = new GoogleAuthProvider();
    google.setCustomParameters({ prompt: "select_account" });
    signInWithPopup(auth, google).catch((e) => {
      if (!/popup-closed|cancelled-popup/.test(e.code)) setError(explain(e));
    });
  }
  return (
    <>
      <button type="button" className="tv-btn tv-btn--primary" onClick={signIn}>
        <i className="ri-google-fill"></i> {label}
      </button>
      {error && <p className={s.error} role="alert">{error}</p>}
    </>
  );
}

function Desk({ user }: { user: User }) {
  const staff = useDocs<{ name?: string }>("staff"); // only staff can read this list, so it doubles as the check
  const tabs = ["News", "Videos", "Enquiries", ...(user.email === OWNER ? ["Staff"] : [])];
  const [tab, setTab] = useState("News");
  const [note, setNote] = useState("");

  // the site is rebuilt after every save, so a change is online about 2 minutes later
  const saved: Saved = async (text) => setNote(text);

  if (staff.error === "denied")
    return (
      <Panel title="This account can't use the admin">
        <p>
          {user.email} isn&apos;t on the staff list. Ask the owner, {OWNER}, to add it under Staff, or sign in with another account.
        </p>
        <GoogleButton label="Use another account" />
        <button type="button" className={s.quiet} onClick={() => signOut(auth)}>Sign out</button>
      </Panel>
    );
  return (
    <div className={s.page}>
      <header className={s.bar}>
        <div className={s.barIn}>
          <a className={s.brand} href="index.html" title="Open the website">
            <img src="assets/img/logo.png" alt="Tavron Engineers" />
            <span>Website admin</span>
          </a>
          <nav className={s.tabs} aria-label="Admin sections">
            {tabs.map((t) => (
              <button type="button" key={t} aria-current={t === tab ? "page" : undefined} onClick={() => (setTab(t), setNote(""))}>{t}</button>
            ))}
          </nav>
          <div className={s.who}>
            <span>{user.email}</span>
            <button type="button" className={s.small} onClick={() => signOut(auth)}>Sign out</button>
          </div>
        </div>
      </header>
      <main className={s.main}>
        {note && <p className={s.note} role="status"><i className="ri-checkbox-circle-line"></i>{note}</p>}
        {staff.error ? (
          <p className={s.error} role="alert">{staff.error}</p>
        ) : !staff.docs ? (
          <p className={s.muted}>Loading…</p>
        ) : (
          <>
            {tab === "News" && <News saved={saved} />}
            {tab === "Videos" && <Videos saved={saved} />}
            {tab === "Enquiries" && <Enquiries />}
            {tab === "Staff" && <Staff people={staff.docs} reload={staff.load} />}
          </>
        )}
      </main>
    </div>
  );
}

// ------------------------------------------------------------------------------------------ news

function News({ saved }: { saved: Saved }) {
  const news = useDocs<Draft>("news");
  const [open, setOpen] = useState<Draft | "new">();
  const close = () => setOpen(undefined);
  if (open) return <NewsForm item={open === "new" ? undefined : open} close={close} saved={async (note) => (await saved(note), close(), void news.load())} />;
  return (
    <>
      <Head title="News">
        <button type="button" className="tv-btn tv-btn--primary" onClick={() => setOpen("new")}><i className="ri-add-line"></i> Write a news item</button>
      </Head>
      {pending(news, "No news yet. Write the first item.") ?? (
        <ul className={s.list}>
          {[...news.docs!].sort((a, b) => b.date.localeCompare(a.date)).map((n) => (
            <li key={n.slug}>
              <div className={s.grow}>
                <button type="button" className={s.title} onClick={() => setOpen(n)}>{n.title}</button>
                <p className={s.meta}>{n.type}, {formatDate(n.date)}</p>
              </div>
              {n.published ? (
                <a className={`${s.pill} ${s.live}`} href={`news/${n.slug}.html`} target="_blank" title="Open its page">Published</a>
              ) : (
                <span className={`${s.pill} ${s.draft}`}>Draft</span>
              )}
              <button type="button" className={s.small} onClick={() => setOpen(n)}>Edit</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function NewsForm({ item, saved, close }: { item?: Draft; saved: Saved; close: () => void }) {
  const task = useTask();
  const [noPhoto, setNoPhoto] = useState(false); // "Remove the photo" was pressed

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const publish = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "publish";
    const f = new FormData(e.currentTarget);
    const text = (name: string) => String(f.get(name) ?? "").trim();
    const lines = (name: string) => text(name).split("\n").map((l) => l.trim()).filter(Boolean);
    task.run(async () => {
      const slug = item?.slug ?? text("slug");
      if (!item && (await getDoc(doc(db, "news", slug))).exists()) throw new Error(`There is already a news item at news/${slug}. Give this one a different address.`);

      const links = lines("links").map((line) => {
        const [label, href, size] = line.split("|").map((part) => part.trim());
        if (!label || !href || !safeLink(href)) throw new Error(`Links: write "${line}" as  label | address . The address is a web address, or a page or file on this site.`);
        return { label, href, ...(size && { size }) };
      });
      const listItems = lines("listItems");
      if (listItems.length && !text("listTitle")) throw new Error("Give the list a heading.");
      const file = f.get("photo") as File;
      const kept = noPhoto ? undefined : item?.image;
      if ((file.size || kept) && !text("alt")) throw new Error("Describe the photo in a few words. People who can't see it, and Google, read this.");

      const photo = file.size ? await upload(file, slug) : kept;
      const next: Draft = {
        slug,
        date: text("date"),
        type: text("type"),
        title: text("title"),
        summary: text("summary"),
        body: text("body").split(/\n\s*\n/).map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean),
        ...(photo && { image: { src: photo.src, width: photo.width, height: photo.height, alt: text("alt") } }),
        ...(listItems.length && { list: { title: text("listTitle"), items: listItems } }),
        ...(links.length && { links }),
        published: publish,
      };
      await setDoc(doc(db, "news", slug), next);
      await saved(
        publish ? `"${next.title}" is published. It will be on the website in about 2 minutes.`
        : item?.published ? `"${next.title}" is a draft again. It will be off the website in about 2 minutes.`
        : "Draft saved. Only staff can see it until it is published.",
      );
    });
  }

  const remove = () =>
    task.run(async () => {
      await deleteDoc(doc(db, "news", item!.slug));
      await saved(`"${item!.title}" was deleted.`);
    });

  return (
    <form onSubmit={save} onKeyDown={noEnter} className={s.form}>
      <Back onClick={close}>All news</Back>
      <Head title={item ? "Edit news item" : "New news item"} />
      <Field label="Title">
        <input
          className="tv-input" name="title" required maxLength={140} defaultValue={item?.title}
          onBlur={(e) => {
            const slug = e.currentTarget.form!.elements.namedItem("slug") as HTMLInputElement | null;
            if (slug && !slug.value) slug.value = slugify(e.currentTarget.value);
          }}
        />
      </Field>
      {item ? (
        <p className={s.address}>Its page: tavron.net/news/{item.slug}.html</p>
      ) : (
        <Field label="Address" hint="Its page will be tavron.net/news/ followed by this, and .html. Lowercase words joined by hyphens. It can't be changed later.">
          <input className="tv-input" name="slug" required maxLength={80} pattern="[a-z0-9]+(-[a-z0-9]+)*" />
        </Field>
      )}
      <div className={s.row}>
        <Field label="Date" hint="As 2026-11-09. For old news, 2022-03 or 2022 also work.">
          <input className="tv-input" name="date" required pattern="\d{4}(-\d{2}(-\d{2})?)?" defaultValue={item?.date ?? today()} />
        </Field>
        <Field label="Type" hint="Dispatch and Event have their own colour.">
          <input className="tv-input" name="type" required maxLength={30} list="types" defaultValue={item?.type} />
          <datalist id="types"><option value="Dispatch" /><option value="Event" /></datalist>
        </Field>
      </div>
      <Field label="Summary" hint="One or two sentences. Shown in the news list, on Google and when the link is shared.">
        <textarea className="tv-input" name="summary" required rows={2} maxLength={300} defaultValue={item?.summary} />
      </Field>

      <Field label="Photo" hint="A real photo, at least 1200 pixels wide. It is shrunk for the web before it is stored.">
        {item?.image && !noPhoto && <img className={s.thumb} src={item.image.src} alt="" />}
        <input className={s.file} type="file" name="photo" accept="image/jpeg,image/png,image/webp" />
      </Field>
      {item?.image && !noPhoto && <p><button type="button" className={s.quiet} onClick={() => setNoPhoto(true)}>Remove the photo</button></p>}
      <Field label="What the photo shows" hint="For example: A 15 KL milk silo strapped to a flatbed truck.">
        <input className="tv-input" name="alt" maxLength={200} defaultValue={item?.image?.alt} />
      </Field>

      <Field label="Text" hint="Leave an empty line between paragraphs.">
        <textarea className="tv-input" name="body" required rows={10} defaultValue={item?.body.join("\n\n")} />
      </Field>

      <Field label="List heading (optional)" hint="For a list beside the text, such as what left the factory.">
        <input className="tv-input" name="listTitle" maxLength={80} defaultValue={item?.list?.title} />
      </Field>
      <Field label="List" hint="One line each.">
        <textarea className="tv-input" name="listItems" rows={4} defaultValue={item?.list?.items.join("\n")} />
      </Field>
      <Field label="Links (optional)" hint="One per line:  label | address | file size.  For example:  See the post on LinkedIn | https://www.linkedin.com/…   or   Dispatch list | news/list.pdf | 1.4 MB">
        <textarea className="tv-input" name="links" rows={2} defaultValue={item?.links?.map((l) => [l.label, l.href, l.size].filter(Boolean).join(" | ")).join("\n")} />
      </Field>

      {task.error && <p className={s.error} role="alert">{task.error}</p>}
      <div className={s.actions}>
        <button className="tv-btn tv-btn--primary" value="publish" disabled={task.busy}>{item?.published ? "Save changes" : "Publish"}</button>
        <button className="tv-btn tv-btn--ghost" value="draft" disabled={task.busy}>{item?.published ? "Take off the website" : "Save as draft"}</button>
        <button type="button" className={s.quiet} onClick={close} disabled={task.busy}>Cancel</button>
        {task.busy && <span className={s.muted}>Working…</span>}
        {item && <Twice className={`${s.quiet} ${s.danger} ${s.push}`} label="Delete" sure="Yes, delete it for good" onConfirm={remove} disabled={task.busy} />}
      </div>
    </form>
  );
}

/** Shrinks a photo to at most 1600 pixels wide, in the browser, and stores it. The site serves it as news-photos/<name>: scripts/news-photos.mjs copies it in before each build. */
async function upload(file: File, slug: string) {
  const picture = await createImageBitmap(file).catch(() => {
    throw new Error("That file isn't a photo the browser can read. Use a JPEG or PNG.");
  });
  const scale = Math.min(1, 1600 / picture.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "#fff"; // behind a see-through PNG
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  const jpeg = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.85));
  if (!jpeg) throw new Error("The photo couldn't be prepared. Try another file.");
  const name = `${slug}-${Date.now()}.jpg`; // a new name each time: a stored photo is never replaced, so it can be cached for good
  await uploadBytes(ref(storage, name), jpeg, { contentType: "image/jpeg", cacheControl: "public, max-age=31536000, immutable" });
  return { src: `news-photos/${name}`, width: canvas.width, height: canvas.height };
}

// ---------------------------------------------------------------------------------------- videos

function Videos({ saved }: { saved: Saved }) {
  const videos = useDocs<Video>("videos");
  const [open, setOpen] = useState<Clip | "new">();
  const close = () => setOpen(undefined);
  if (open) return <VideoForm video={open === "new" ? undefined : open} others={videos.docs ?? []} close={close} saved={async (note) => (await saved(note), close(), void videos.load())} />;
  return (
    <>
      <Head title="Videos">
        <button type="button" className="tv-btn tv-btn--primary" onClick={() => setOpen("new")}><i className="ri-add-line"></i> Add a video</button>
      </Head>
      {pending(videos, "No videos yet. Add the first one.") ?? (
        <ul className={s.list}>
          {/* as on the Videos page: newest first, the same date in the order they were added */}
          {[...videos.docs!].sort((a, b) => b.date.localeCompare(a.date)).map((v) => (
            <li key={v.id}>
              <img className={s.still} src={`https://i.ytimg.com/vi/${youtubeId(v.youtube)}/mqdefault.jpg`} alt="" loading="lazy" />
              <div className={s.grow}>
                <button type="button" className={s.title} onClick={() => setOpen(v)}>{v.title}</button>
                <p className={s.meta}>{formatDate(v.date)}{v.duration && `, ${v.duration}`}</p>
              </div>
              <button type="button" className={s.small} onClick={() => setOpen(v)}>Edit</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function VideoForm({ video, others, saved, close }: { video?: Clip; others: Clip[]; saved: Saved; close: () => void }) {
  const task = useTask();

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (name: string) => String(f.get(name) ?? "").trim();
    task.run(async () => {
      const youtube = youtubeId(text("youtube"));
      if (!youtube) throw new Error("That isn't a link to a YouTube video. Copy it from the Share button on YouTube.");
      if (others.some((o) => o.id !== video?.id && youtubeId(o.youtube) === youtube)) throw new Error("That video is already on the Videos page.");
      const related = { label: text("relatedLabel"), href: text("relatedHref") };
      if (!related.label !== !related.href) throw new Error("For the related page, fill in both its name and its address, or leave both empty.");
      if (related.href && !safeLink(related.href)) throw new Error("The related page's address should be a page on this site, such as evaporators.html.");
      const next: Video = {
        youtube: text("youtube"),
        title: text("title"),
        date: text("date"),
        ...(text("duration") && { duration: text("duration") }),
        ...(text("description") && { description: text("description") }),
        ...(f.get("portrait") && { portrait: true }),
        ...(related.label && { related }),
      };
      // a new video's id is the time it was added: videos with the same date are shown in id order
      await setDoc(doc(db, "videos", video?.id ?? String(Date.now())), next);
      await saved(`"${next.title}" is saved. It will be on the Videos page in about 2 minutes.`);
    });
  }

  const remove = () =>
    task.run(async () => {
      await deleteDoc(doc(db, "videos", video!.id));
      await saved(`"${video!.title}" was removed. It will be off the Videos page in about 2 minutes.`);
    });

  return (
    <form onSubmit={save} onKeyDown={noEnter} className={s.form}>
      <Back onClick={close}>All videos</Back>
      <Head title={video ? "Edit video" : "Add a video"} />
      <Field label="YouTube link" hint="Upload the video to YouTube first, then paste its link here.">
        <input className="tv-input" name="youtube" required defaultValue={video?.youtube} placeholder="https://www.youtube.com/watch?v=…" />
      </Field>
      <Field label="Title">
        <input className="tv-input" name="title" required maxLength={120} defaultValue={video?.title} />
      </Field>
      <div className={s.row}>
        <Field label="Upload date" hint="The newest video comes first.">
          <input className="tv-input" type="date" name="date" required defaultValue={video?.date ?? today()} />
        </Field>
        <Field label="Length (optional)" hint="As YouTube shows it: 1:17">
          <input className="tv-input" name="duration" pattern="\d{1,2}(:\d{2}){1,2}" defaultValue={video?.duration} />
        </Field>
      </div>
      <Field label="Description (optional)" hint="A sentence about what the video shows. Google reads it.">
        <textarea className="tv-input" name="description" rows={2} maxLength={300} defaultValue={video?.description} />
      </Field>
      <div className={s.row}>
        <Field label="Related page (optional)" hint="Its name, as the link should read: Evaporators">
          <input className="tv-input" name="relatedLabel" maxLength={60} defaultValue={video?.related?.label} />
        </Field>
        <Field label="Related page's address" hint="For example: evaporators.html">
          <input className="tv-input" name="relatedHref" maxLength={120} defaultValue={video?.related?.href} />
        </Field>
      </div>
      <label className={s.check}>
        <input type="checkbox" name="portrait" defaultChecked={video?.portrait} />
        <span>Filmed upright on a phone (shown full height instead of between black bars)</span>
      </label>

      {task.error && <p className={s.error} role="alert">{task.error}</p>}
      <div className={s.actions}>
        <button className="tv-btn tv-btn--primary" disabled={task.busy}>{video ? "Save changes" : "Add to the Videos page"}</button>
        <button type="button" className={s.quiet} onClick={close} disabled={task.busy}>Cancel</button>
        {task.busy && <span className={s.muted}>Working…</span>}
        {video && <Twice className={`${s.quiet} ${s.danger} ${s.push}`} label="Remove" sure="Yes, remove it" onConfirm={remove} disabled={task.busy} />}
      </div>
    </form>
  );
}

// ------------------------------------------------------------------------------------- enquiries

const NEWEST: QueryConstraint[] = [orderBy("at", "desc"), limit(200)];

function Enquiries() {
  const leads = useDocs<Lead>("leads", NEWEST); // ponytail: the newest 200 only; add paging or a spreadsheet export when Tavron needs older ones
  const task = useTask();
  const remove = (id: string) =>
    task.run(async () => {
      await deleteDoc(doc(db, "leads", id));
      await leads.load();
    });
  return (
    <>
      <Head title="Enquiries" />
      <p className={s.intro}>
        Everyone who left their details to download a document, newest first. A visitor is asked once, so their later downloads are listed under the same details.
      </p>
      {task.error && <p className={s.error} role="alert">{task.error}</p>}
      {pending(leads, "No enquiries yet. They appear here when someone downloads a document from the website.") ?? (
        <ul className={s.list}>
          {leads.docs!.map((l) => (
            <li key={l.id}>
              <div className={s.grow}>
                <p className={s.title}>
                  {l.name}, <a href={l.contact.includes("@") ? `mailto:${l.contact}` : `tel:${l.contact.replace(/[^\d+]/g, "")}`}>{l.contact}</a>
                </p>
                <p className={s.meta}>
                  Downloaded <a href={l.document} target="_blank">{l.title || l.document.split("/").pop()}</a> from{" "}
                  <a href={l.page || "index.html"} target="_blank">{l.page || "the home page"}</a>
                </p>
              </div>
              <span className={s.when}>{when(l.at)}</span>
              <Twice className={`${s.quiet} ${s.danger}`} label="Remove" sure="Yes, remove" onConfirm={() => remove(l.id)} disabled={task.busy} />
            </li>
          ))}
        </ul>
      )}
      {leads.docs?.length === 200 && <p className={s.muted}>Showing the newest 200.</p>}
    </>
  );
}

// ----------------------------------------------------------------------------------------- staff

function Staff({ people, reload }: { people: { id: string; name?: string }[]; reload: () => Promise<void> }) {
  const task = useTask();

  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const email = String(f.get("email")).trim().toLowerCase();
    task.run(async () => {
      if (email === OWNER) throw new Error("That is the owner's own address. It always has access.");
      if (email.includes("/")) throw new Error("That address can't be used here.");
      await setDoc(doc(db, "staff", email), { name: String(f.get("name")).trim(), added: new Date().toISOString() });
      form.reset();
      await reload();
    });
  }

  const remove = (email: string) =>
    task.run(async () => {
      await deleteDoc(doc(db, "staff", email));
      await reload();
    });

  return (
    <>
      <Head title="Staff" />
      <p className={s.intro}>
        These people can sign in here with their Google account to write news, add videos and see enquiries. Only you, signed in as {OWNER}, can
        change this list. Removing someone stops their access straight away.
      </p>
      <ul className={s.list}>
        <li>
          <div className={s.grow}>
            <p className={s.title}>{OWNER}</p>
            <p className={s.meta}>Owner</p>
          </div>
        </li>
        {people.map((p) => (
          <li key={p.id}>
            <div className={s.grow}>
              <p className={s.title}>{p.name || p.id}</p>
              {p.name && <p className={s.meta}>{p.id}</p>}
            </div>
            <Twice className={`${s.quiet} ${s.danger}`} label="Remove" sure="Yes, remove" onConfirm={() => remove(p.id)} disabled={task.busy} />
          </li>
        ))}
      </ul>
      <form onSubmit={add} className={s.form}>
        <h2 className={s.h2}>Add someone</h2>
        <div className={s.row}>
          <Field label="Their Google account's email address">
            <input className="tv-input" type="email" name="email" required />
          </Field>
          <Field label="Name">
            <input className="tv-input" name="name" maxLength={80} />
          </Field>
        </div>
        {task.error && <p className={s.error} role="alert">{task.error}</p>}
        <button className="tv-btn tv-btn--primary" disabled={task.busy}>Add to staff</button>
      </form>
    </>
  );
}

// --------------------------------------------------------------------------------------- helpers

function Head({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className={s.head}>
      <h1>{title}</h1>
      {children}
    </div>
  );
}

function Back({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={s.back} onClick={onClick}>
      <i className="ri-arrow-left-line"></i>
      {children}
    </button>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className={s.field}>
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

/** a button that asks first: the first press turns it into "Yes, …", the second one acts */
function Twice({ label, sure, onConfirm, className, disabled }: { label: string; sure: string; onConfirm: () => void; className: string; disabled?: boolean }) {
  const [armed, setArmed] = useState(false);
  return (
    <button type="button" className={className} disabled={disabled} onClick={armed ? onConfirm : () => setArmed(true)}>
      {armed ? sure : label}
    </button>
  );
}

/** what a list shows while it loads, if it can't be read, or when it's empty; null once there are rows */
function pending(list: { docs?: unknown[]; error?: string }, empty: string) {
  if (list.error) return <p className={s.error} role="alert">{list.error}</p>;
  if (!list.docs) return <p className={s.muted}>Loading…</p>;
  if (!list.docs.length) return <p className={s.muted}>{empty}</p>;
  return null;
}

const ALL: QueryConstraint[] = [];

/** a collection's documents with their ids, and `load` to read them again after a change */
function useDocs<T>(name: string, constraints = ALL) {
  const [docs, setDocs] = useState<(T & { id: string })[]>();
  const [error, setError] = useState<string>(); // "denied": this account may not read the collection
  const load = useCallback(
    () =>
      getDocs(query(collection(db, name), ...constraints)).then(
        (found) => setDocs(found.docs.map((d) => ({ ...(d.data() as T), id: d.id }))),
        (e) => setError(e.code === "permission-denied" ? "denied" : explain(e)),
      ),
    [name, constraints],
  );
  useEffect(() => void load(), [load]);
  return { docs, error, load };
}

/** runs a form's work with its buttons disabled, and keeps what went wrong, in words, for the form to show */
function useTask() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function run(work: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (e) {
      setError(explain(e));
    } finally {
      setBusy(false);
    }
  }
  return { busy, error, run };
}

/** Enter in a one-line field would press the form's first button (Publish); here it does nothing */
function noEnter(e: KeyboardEvent<HTMLFormElement>) {
  if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") e.preventDefault();
}

function explain(e: unknown) {
  const code = (e as { code?: string }).code ?? "";
  if (code === "auth/unauthorized-domain")
    return `Google sign-in isn't switched on for ${location.hostname} yet. Add it in the Firebase console: Authentication, Settings, Authorized domains.`;
  if (/permission-denied|storage\/unauthorized/.test(code)) return "This account isn't allowed to do that.";
  if (/unavailable|network|retry-limit/.test(code)) return "The server couldn't be reached. Check the internet connection and try again.";
  if (code === "storage/unknown") return "The photo couldn't be stored. If Storage isn't set up in the Firebase console yet, that comes first.";
  return e instanceof Error ? e.message : String(e);
}

/** an address a link may point to: a web address, or a page or file on this site (never javascript: and the like) */
const safeLink = (href: string) => /^https?:\/\/\S+$/.test(href) || /^[^\s:]+$/.test(href);

const slugify = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");

/** 2026-11-12, by the clock of whoever is writing */
const today = () => new Date().toLocaleDateString("en-CA");

/** "13 Dec 2026, 4:30 pm", in the reader's own time */
const when = (ms: number) =>
  new Date(ms).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
