import { Site } from "@/components/Site";
import s from "./Why.module.css";

// Why Tavron is the founder's pitch in four lines, each with one piece of proof (owner's choice,
// 2026-12-12). Type uses only the site's own sizes: tv-h1, tv-h3 and body text.
// Founders and clients are from downloads/TavronProfile.pdf. Tavron to confirm pharma work.

const stages = ["Design", "Manufacture", "Install", "Commission", "Service"];

// [file in assets/img/clients, name]; all on the profile's client list
const logos = [
  ["pepsico.png", "PepsiCo"],
  ["hatson.png", "Hatsun Agro Product"],
  ["cavinkare.jpg", "CavinKare"],
  ["creamline-jersey.png", "Creamline Dairy (Jersey)"],
  ["suguna.jpg", "Suguna Foods"],
  ["grb.jpg", "GRB Dairy Foods"],
  ["gowerview-foods.png", "Gower View Foods, England"],
  ["aachi.png", "Aachi Spices and Foods"],
];

const industries = [
  ["Dairy", "dairy.html"],
  ["Food and beverages", "food-beverages.html"],
  ["Chemicals", "chemicals.html"],
  ["Pharma", "pharma.html"],
  ["Nutraceuticals", "nutraceuticals.html"],
  ["Cosmetics", "cosmetics.html"],
];

export default function Page() {
  return (
    <Site
      title="Why Tavron | Process Equipment and Turnkey Plants, Chennai"
      description="Tavron takes process plants from drawing to production, has done it since 2004, and serves dairy, food, chemical, pharma and cosmetics makers including ITC, PepsiCo, Hatsun and CavinKare."
      path="why.html"
      image="assets/img/hero/hero-aisle.jpg"
      active="menu_why"
    >
      <main id="main" className={s.page}>
        <section className={s.hero}>
          <div className={`tv-wrap ${s.heroIn}`}>
            <h1 className="tv-h1">Why Tavron</h1>
            <img className={s.photo} src="assets/img/hero/hero-aisle.jpg" alt="Stainless steel tanks and pipework in a process plant" />
          </div>
        </section>

        <section className={s.list}>
          <div className="tv-wrap">
            <ol className={s.reasons}>
              <li>
                <h2 className="tv-h3">We take your plant from drawing to production.</h2>
                <p className={s.stages}>{stages.map((x) => <span key={x}>{x}</span>)}</p>
              </li>
              <li>
                <h2 className="tv-h3">We've done this for over 20 years.</h2>
                <p>S. D. Samuel and S. Subramani started Tavron in Chennai in 2004. Before that, they worked at Alfa Laval, Praj, Jektron Engineers and HVF Avadi. <a href="about.html">About us</a></p>
              </li>
              <li>
                <h2 className="tv-h3">ITC, PepsiCo, Hatsun and CavinKare trust us.</h2>
                <div>
                  <ul className={s.logos}>
                    {logos.map(([file, name]) => <li key={file}><img src={`assets/img/clients/${file}`} loading="lazy" alt={name} /></li>)}
                  </ul>
                  <p><a href="clients.html">All clients</a></p>
                </div>
              </li>
              <li>
                <h2 className="tv-h3">Dairy, food, chemicals, pharma, cosmetics: we've built for all of them.</h2>
                <ul className={s.chips}>
                  {industries.map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}
                </ul>
              </li>
            </ol>
          </div>
        </section>

        <section className="tv-section tv-section--tight">
          <div className="tv-wrap">
            <div className="tv-cta">
              <div className="tv-cta__text">
                <h2 className="tv-h2">Tell us what you want to make.</h2>
                <p>Send your product, capacity and site. We will reply with a scheme and a budget.</p>
              </div>
              <div className="tv-cta__actions">
                <a href="contact.html" className="tv-btn tv-btn--primary">Contact us</a>
                <a href="mailto:sales@tavron.net" className="tv-btn tv-btn--on-dark">sales@tavron.net</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Site>
  );
}
