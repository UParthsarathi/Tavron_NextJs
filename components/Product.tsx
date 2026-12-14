import type { ReactNode } from "react";
import { REVIEW } from "@/lib/site";
import type { Link } from "./Doc";
import { ModelPicker, type Img, type Item } from "./ModelPicker";
import s from "./Product.module.css";

// A product page, laid out like the bulk milk cooler page: a plain white page with the photo beside
// two sentences, one ruled row of facts, an optional picker for sizes or models (with an optional
// table), photo-beside-text sections alternating sides, one technical data table, then questions
// beside downloads and related products. No cards, bullets, numbering or capital-letter labels.
// Publishes Product (and FAQPage) data for search engines.

export type Story = { title: string; text: string[]; img?: Img };

type Props = {
  /** breadcrumb name */
  name: string;
  /** the h1, when it differs from the breadcrumb name */
  title?: string;
  intro: string;
  /** or "{{Photo of …}}" while Tavron hasn't sent one: a yellow box in its place */
  photo: Img | string;
  /** 3–4 [label, value] facts in one ruled row */
  facts: [string, string][];
  range?: { title: string; lead?: string; label?: string; items?: Item[]; table?: { head: string[]; rows: string[][] }; note?: string };
  /** extra sections after the range, e.g. a drawing (use <Extra>) */
  children?: ReactNode;
  stories: Story[];
  specs: [string, string][];
  faq?: [string, string][];
  /** brochures; the first is also linked beside the quotation button */
  files?: Link[];
  related: Link[];
  /** Product.category for search engines */
  category: string;
};

const abs = (src: string) => `https://tavron.net/${src}`;

// "{{Motor power, kW}}" anywhere in a page's text is a value only Tavron can give: it shows as a
// yellow box with that label until it's replaced. `npm run fills` lists every one left, and a
// production build stops while any remain, so none can go live. A label starts with a capital and
// has no quotes or braces, which keeps JSX style objects ({{ left: … }}) from matching.
function fill(text: string): ReactNode {
  const parts = text.split(/\{\{([A-Z][^{}"]*)\}\}/); // the labels land at the odd indexes
  return parts.length === 1 ? text : parts.map((x, i) => (i % 2 ? <mark key={i} className="tv-fill">{x}</mark> : x));
}

function Paras({ st }: { st: Story }) {
  return <>{st.text.map((t) => <p key={t.slice(0, 48)}>{fill(t)}</p>)}</>;
}

/** A titled section in the page's rhythm, for content a page needs beyond the standard parts. */
export function Extra({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={s.extra}>
      <h2 className={s.h2}>{title}</h2>
      {children}
    </section>
  );
}

export function Product(p: Props) {
  if (process.env.NODE_ENV === "production" && !REVIEW && /\{\{[A-Z][^{}"]*\}\}/.test(JSON.stringify({ ...p, children: undefined })))
    throw new Error(`${p.name}: fill in its {{…}} fields before building (npm run fills lists them)`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: p.title ?? p.name,
        category: p.category,
        description: p.intro,
        image: [p.photo, ...(p.range?.items ?? []).map((i) => i.img)].filter((i) => typeof i !== "string").map((i) => abs(i[0])),
        brand: { "@type": "Brand", name: "Tavron Engineers" },
        manufacturer: { "@type": "Organization", name: "Tavron Engineers", url: "https://tavron.net/", address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" } },
      },
      ...(p.faq ? [{ "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : []),
    ],
  };
  const brochure = p.files?.[0];
  // photo sections alternate sides; sections without a photo don't count
  const flips = p.stories.reduce<boolean[]>((acc, st) => {
    const n = acc.filter((_, j) => p.stories[j].img).length;
    return [...acc, !!st.img && n % 2 === 1];
  }, []);

  return (
    <main id="main" className={s.page}>
      <div className={s.wrap}>
        <header className={s.hero}>
          <div>
            <ol className={s.crumb}>
              <li><a href="index.html">Home</a></li>
              <li><a href="index.html#products">Products</a></li>
              <li aria-current="page">{p.name}</li>
            </ol>
            <h1 className={s.title}>{p.title ?? p.name}</h1>
            <p className={s.intro}>{fill(p.intro)}</p>
            <div className={s.act}>
              <a href="contact.html" className="tv-btn tv-btn--primary">Request a quotation</a>
              {brochure && <a href={brochure[1]} className={s.plain} target="_blank" rel="noopener">{`Brochure, PDF ${brochure[2] ?? ""}`.trim()}</a>}
            </div>
          </div>
          <figure className={s.heroFig}>
            {typeof p.photo === "string" ? <div className="tv-photo-needed">{fill(p.photo)}</div> : <img src={p.photo[0]} width={p.photo[1]} height={p.photo[2]} alt={p.photo[3]} className={p.photo[4] && s.whole} />}
          </figure>
        </header>

        <dl className={s.facts}>
          {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{fill(v)}</dd></div>)}
        </dl>

        {p.range && (
          <section className={s.range} aria-labelledby="range">
            <h2 className={s.h2} id="range">{p.range.title}</h2>
            {p.range.lead && <p className={s.lead}>{fill(p.range.lead)}</p>}
            {p.range.items && <ModelPicker items={p.range.items} label={p.range.label ?? p.range.title} />}
            {p.range.table && (
              <table className={`${s.table} ${s.wideTable}`}>
                <thead><tr>{p.range.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {p.range.table.rows.map(([first, ...rest]) => (
                    <tr key={first}><th scope="row">{fill(first)}</th>{rest.map((c, j) => <td key={j}>{fill(c)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            )}
            {p.range.note && <p className={s.note}>{fill(p.range.note)}</p>}
          </section>
        )}

        {p.children}

        {p.stories.map((st, i) =>
          st.img ? (
            <section key={st.title} className={flips[i] ? `${s.story} ${s.flip}` : s.story}>
              <figure className={s.storyFig}>
                <img src={st.img[0]} width={st.img[1]} height={st.img[2]} loading="lazy" alt={st.img[3]} className={st.img[4] && s.whole} data-lightbox={st.img[0]} />
              </figure>
              <div className={s.storyText}>
                <h2 className={s.h2}>{st.title}</h2>
                <Paras st={st} />
              </div>
            </section>
          ) : (
            <section key={st.title} className={`${s.story} ${s.plainStory}`}>
              <h2 className={s.h2}>{st.title}</h2>
              <div className={s.storyText}><Paras st={st} /></div>
            </section>
          ),
        )}

        <section className={s.data} aria-labelledby="data">
          <h2 className={s.h2} id="data">Technical data</h2>
          <table className={s.table}>
            <tbody>{p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{fill(v)}</td></tr>)}</tbody>
          </table>
        </section>

        <section className={s.end}>
          <div>
            {p.faq && (
              <>
                <h2 className={s.h2}>Questions</h2>
                <div className={s.faq}>
                  {p.faq.map(([q, a]) => (
                    <details key={q}>
                      <summary>{q}</summary>
                      <p>{fill(a)}</p>
                    </details>
                  ))}
                </div>
              </>
            )}
          </div>
          <div>
            {p.files && (
              <>
                <h2 className={s.h3}>Downloads</h2>
                {p.files.map(([label, href, size]) => (
                  <p key={href} className={s.links}><a href={href} target="_blank" rel="noopener">{label}</a>{size && <span>PDF, {size}</span>}</p>
                ))}
              </>
            )}
            <h2 className={s.h3}>Related</h2>
            {p.related.map(([label, href]) => <p key={href} className={s.links}><a href={href}>{label}</a></p>)}
          </div>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
