import { formatDate, type NewsItem } from "@/lib/news";
import s from "./News.module.css";

export { s };

const MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

/** "2026-11-05" → "05 Nov", "2022-03" → "Mar", "2023" → "2023"; with the year: "05 Nov 2026" */
function shortDate(date: string, year = false) {
  const [y, m, d] = date.split("-");
  if (!m) return y;
  return [d, MON[Number(m) - 1], year && y].filter(Boolean).join(" ");
}

/** the item's type, in its colour, and its date */
export function NewsMeta({ item }: { item: NewsItem }) {
  return (
    <p className={s.meta}>
      <span className={s.tag}>{item.type}</span>
      <time dateTime={item.date}>{formatDate(item.date)}</time>
    </p>
  );
}

/** one of the newest items: a small photo at the side (or a plain block of the same size), then date
    and type, title and summary; the whole card a link to the item */
export function NewsCard({ item, eager = false }: { item: NewsItem; eager?: boolean }) {
  return (
    <article className={s.card} data-type={item.type.toLowerCase()}>
      {item.image ? (
        <figure className={`${s.cardPhoto} tv-num`}>
          <img src={item.image.src} width={item.image.width} height={item.image.height} loading={eager ? undefined : "lazy"} alt={item.image.alt} />
        </figure>
      ) : (
        <div className={s.cardPhoto} />
      )}
      <div className={s.cardText}>
        <p className={`${s.meta} ${s.cardMeta}`}>
          <time dateTime={item.date}>{shortDate(item.date, true)}</time>
          <span className={s.tag}>{item.type}</span>
        </p>
        <h3 className={s.cardTitle}><a href={`news/${item.slug}`}>{item.title}</a></h3>
        <p className={s.cardSummary}>{item.summary}</p>
      </div>
    </article>
  );
}

/** an older item: one line of date, type and title, the whole line a link to the item */
export function NewsLine({ item }: { item: NewsItem }) {
  return (
    <li className={s.line} data-type={item.type.toLowerCase()}>
      <a href={`news/${item.slug}`}>
        <time className={s.lineDate} dateTime={item.date}>{shortDate(item.date)}</time>
        <span className={s.tag}>{item.type}</span>
        <span className={s.lineTitle}>{item.title}</span>
      </a>
    </li>
  );
}

/** a card for the home page: photo, meta, title and summary, the whole card a link to the item */
export function NewsRow({ item }: { item: NewsItem }) {
  return (
    <article className={s.row} data-type={item.type.toLowerCase()}>
      {item.image && (
        <figure className={`${s.rowPhoto} tv-num`}>
          <img src={item.image.src} width={item.image.width} height={item.image.height} loading="lazy" alt={item.image.alt} />
        </figure>
      )}
      <div className={s.rowText}>
        <NewsMeta item={item} />
        <h3 className={s.rowTitle}><a href={`news/${item.slug}`}>{item.title}</a></h3>
        <p className={s.rowSummary}>{item.summary}</p>
      </div>
    </article>
  );
}

/** the newest items, for pages other than /news (the home page) */
export function NewsStrip({ items }: { items: NewsItem[] }) {
  if (!items.length) return null;
  return (
    <section className="tv-section tv-section--surface" id="news" aria-labelledby="news-title">
      <div className="tv-wrap">
        <div className={s.stripHead}>
          <div className="tv-head">
            <span className="tv-eyebrow">News</span>
            <h2 className="tv-h2" id="news-title">From the factory</h2>
            <p>What&apos;s leaving our Chennai factory, and where to meet the team.</p>
          </div>
          <a href="news.html" className="tv-btn tv-btn--ghost">All news</a>
        </div>
        <div className={`${s.page} ${s.strip}`}>
          {items.map((item) => <NewsRow key={item.slug} item={item} />)}
        </div>
      </div>
    </section>
  );
}

/** closing band on the news pages */
export function NewsBand() {
  return (
    <section className={s.band}>
      <div className={`${s.wrap} ${s.bandGrid}`}>
        <div>
          <h2 className={s.bandTitle}>Tell us about your line.</h2>
          <p className={s.bandText}>Send your capacity and product mix. We&apos;ll come back with a scheme and a budget.</p>
        </div>
        <div className={s.bandActions}>
          <a href="contact.html" className="tv-btn tv-btn--primary">Request a quotation</a>
          <a href="https://www.linkedin.com/company/tavron-engineers" target="_blank" rel="noopener" className="tv-btn tv-btn--on-dark">Follow us on LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
