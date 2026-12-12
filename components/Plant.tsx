import type { ReactNode } from "react";
import type { Link } from "./Doc";
import s from "./Plant.module.css";

// A turnkey plant page, laid out like a plain catalogue: title, intro and a photo; the key facts in
// one row; the equipment as a numbered list in process order; a spec table; related plants; then
// dairies we work with, FAQ and the next step. Plain headings, facts over adjectives.

/** [src, width, height, alt] */
export type Img = [string, number, number, string];

type Props = {
  crumb: string;
  title: string;
  intro: string;
  /** the opening photo */
  photo: Img;
  /** equipment in process order, a photo where we have a real one */
  equipment: { name: string; text: ReactNode; href?: string; img?: Img }[];
  /** "Sizes and specifications": [what, range] */
  specs?: [string, ReactNode][];
  /** "Projects", from the client list in downloads/TavronProfile.pdf: [client, what we built] */
  projects?: [string, string][];
  /** "Related plants": [label, href] */
  also?: [string, string][];
  facts: [string, string][];
  /** questions and answers, also published as FAQPage data */
  faq?: [string, string][];
  /** "Dairies we work with", shown unless false */
  dairies?: boolean;
  /** `ask` finishes "Tell us …, and we'll come back with a scheme and a budget." */
  close: { title: string; ask: string; files: Link[] };
  /** ends the WhatsApp message "Hi Tavron, I'd like …." */
  wa: string;
};

const pdf = (href: string) => href.endsWith(".pdf");

// Photos that several plants share.
export const photos = {
  htst: ["assets/img/projects/MilkProcessing/milkpro7b.jpg", 700, 525, "Skid-mounted HTST pasteurizer with plate heat exchanger"],
  tank: ["assets/img/projects/MilkProcessing/milkpro6b.jpg", 500, 707, "Insulated vertical stainless-steel process tank with top agitator"],
  phe: ["assets/img/projects/MilkProcessing/milkpro1b.jpg", 700, 791, "Plate heat exchanger on a stainless-steel frame"],
  pumps: ["assets/img/pumps/pumps1b.jpg", 500, 400, "Stainless-steel centrifugal pumps"],
  cip: ["assets/img/projects/MilkProcessing/milkpro2b.jpg", 700, 394, "Skid-mounted CIP system with tanks and control panel"],
  spray: ["assets/img/projects/MilkProcessing/milkpro5b.jpg", 700, 538, "Rendering of a multi-floor spray dryer plant with drying chamber and cyclone"],
} satisfies Record<string, Img>;

/** dairies on our client list: [logo in assets/img/clients, name] */
const dairies: [string, string][] = [
  ["hatson.png", "Hatsun"], ["heritage.jpg", "Heritage"], ["doodla.jpg", "Dodla Dairy"], ["parag.jpg", "Parag"],
  ["prabhat.jpg", "Prabhat Dairy"], ["thirumala.jpg", "Thirumala"], ["creamline-jersey.png", "Creamline Jersey"], ["shruthi-milk.png", "Shruthi Milk"],
  ["kcmilk.jpg", "KC Milk"], ["cowma.jpg", "Cowma Milk"], ["tamil.jpg", "Tamil Paal"], ["vallhabha.jpg", "Vallhabha"],
];

/** a section: heading, an optional line under it, then its content */
function Row({ id, title, lead, children }: { id: string; title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section aria-labelledby={id} className={s.block}>
      <div>
        <h2 className={s.h2} id={id}>{title}</h2>
        {lead && <p className={s.lead}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function Plant(p: Props) {
  const waHref = "https://wa.me/919176610713?text=" + encodeURIComponent(`Hi Tavron, I'd like ${p.wa}.`).replace(/'/g, "%27");
  const brochure = p.close.files.find(([, href]) => pdf(href));

  const hero = p.photo;

  return (
    <main id="main" className={s.page}>
      <div className={s.wrap}>
        <div className={s.hero}>
          <div>
            <ol className={s.crumb}>
              <li><a href="index.html">Home</a></li>
              <li><a href="index.html#turnkey">Turnkey solutions</a></li>
              <li aria-current="page">{p.crumb}</li>
            </ol>
            <h1 className={s.title}>{p.title}</h1>
            <p className={s.intro}>{p.intro}</p>
            <div className={s.act}>
              <a href="contact.html" className="tv-btn tv-btn--primary">{"Plan a plant with us "}<i className="ri-arrow-right-line"></i></a>
              {brochure && (
                <a href={brochure[1]} className="tv-btn tv-btn--ghost" target="_blank" rel="noopener">
                  {`${brochure[0]} (PDF) `}<i className="ri-download-2-line"></i>
                </a>
              )}
            </div>
          </div>
          <figure className={`${s.fig} tv-num`}>
            <img className={s.photo} src={hero[0]} width={hero[1]} height={hero[2]} alt={hero[3]} data-lightbox={hero[0]} />
          </figure>
        </div>

        <dl className={s.facts}>
          {p.facts.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
        </dl>

        <Row id="pl-equipment" title="Equipment" lead="In process order. P&ID and layout drawings come with your proposal.">
          <ol className={s.equip}>
            {p.equipment.map((e) => (
              <li key={e.name}>
                {e.img ? <img src={e.img[0]} width={e.img[1]} height={e.img[2]} loading="lazy" alt={e.img[3]} data-lightbox={e.img[0]} /> : <span />}
                <div>
                  <h3>{e.href ? <a href={e.href}>{e.name}</a> : e.name}</h3>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Row>
        {p.specs && (
          <Row id="pl-specs" title="Sizes and specifications">
            <table className={s.specs}>
              <tbody>
                {p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
              </tbody>
            </table>
          </Row>
        )}
        {p.projects && (
          <Row id="pl-projects" title="Projects" lead={<>From our client list. <a href="clients.html">All clients</a></>}>
            <table className={s.specs}>
              <tbody>
                {p.projects.map(([who, what]) => <tr key={who}><th scope="row">{who}</th><td>{what}</td></tr>)}
              </tbody>
            </table>
          </Row>
        )}
        {p.also && (
          <Row id="pl-also" title="Related plants">
            <ul className={s.also}>
              {p.also.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </Row>
        )}


        {p.dairies !== false && (
          <Row id="pl-dairies" title="Dairies we work with" lead={<>Some of the dairies on our client list. <a href="clients.html">All clients</a></>}>
            <ul className={s.logos}>
              {dairies.map(([file, name]) => <li key={file}><img src={`assets/img/clients/${file}`} loading="lazy" alt={name} /></li>)}
            </ul>
          </Row>
        )}

        {p.faq && (
          <Row id="pl-faq" title="FAQ" lead={<>Something else? Call <a href="tel:+919176610713">+91&nbsp;91766&nbsp;10713</a>.</>}>
            <div className={s.faq}>
              {p.faq.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary><h3>{q}</h3></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
                }),
              }}
            />
          </Row>
        )}
      </div>

      <section className={s.close} aria-labelledby="pl-close">
        <div className={`${s.wrap} ${s.closeIn}`}>
          <div>
            <h2 className={s.h2} id="pl-close">{p.close.title}</h2>
            <p className={s.lead}>Tell us {p.close.ask}, and we&apos;ll come back with a scheme and a budget.</p>
          </div>
          <div>
            <div className={s.act}>
              <a href="contact.html" className="tv-btn tv-btn--primary">{"Plan a plant with us "}<i className="ri-arrow-right-line"></i></a>
              <a href={waHref} className="tv-btn tv-btn--ghost" target="_blank" rel="noopener">WhatsApp us</a>
            </div>
            <div className={s.files}>
              {p.close.files.map(([label, href, size]) => (
                <a key={href} href={href} {...(pdf(href) ? { target: "_blank", rel: "noopener" } : {})}>
                  {label}
                  {size && <small>{`PDF, ${size}`}</small>}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
