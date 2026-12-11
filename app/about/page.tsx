import { Site } from "@/components/Site";
import s from "./About.module.css";

// About: the founders, their careers, and what Tavron stands for.

// The founders' careers, from "The key people" in downloads/TavronProfile.pdf.
// [name, role, career steps in order]
const founders: [string, string, string[]][] = [
  [
    "S. D. Samuel",
    "Director, Technical",
    [
      "Graduated in mechanical engineering.",
      "Started as a trainee engineer at Heavy Vehicles Factory, Avadi, learning detail engineering and the design of food process and thermal equipment.",
      "At Jektron Engineers, ran complete turnkey liquid milk and milk powder projects, from sales and detail engineering to execution.",
      "At Tavron, leads milk powder, liquid milk, evaporator and spray dryer plants, and their automation from mechanical work to SCADA.",
    ],
  ],
  [
    "S. Subramani",
    "Director, Admin",
    [
      "Started at Alfa Laval, executing projects for leading food, beverage and pharmaceutical companies.",
      "At Praj Industries, executed projects for distilleries and breweries.",
      "Built his knowledge of automated sheet metal and heavy engineering fabrication.",
      "At Tavron, leads project execution, production and people, delivering turnkey projects on time.",
    ],
  ],
];

// From "Tavron vision" in the company profile, and the values on the earlier About page.
const values = [
  ["Integrity", "Fair, honest, transparent and ethical. Everything we do must stand the test of public scrutiny."],
  ["Responsibility", "Environmental and social principles in the way we work, and ownership of what our decisions lead to."],
  ["Excellence", "The highest standards of quality, and technology and skills that keep improving."],
  ["Pioneering", "Bold and agile, using deep customer insight to develop new solutions."],
  ["Unity", "Investment in our people and partners, continuous learning, trust and mutual respect."],
];

export default function Page() {
  return (
    <Site
      title="About Tavron Engineers | Process Equipment Manufacturer, Chennai"
      description="Tavron Engineers was founded in Chennai in 2004 by S. D. Samuel and S. Subramani. Our founders, their careers, and our vision, mission and values."
      ogDescription="Founded in Chennai in 2004 by S. D. Samuel and S. Subramani. Process equipment and turnkey plants for dairy, food, beverage and pharma."
      path="about.html"
      image="assets/img/about-certificate.png"
      active="menu_about"
    >
      <main id="main" className={s.page}>
        <section className={s.hero}>
          <div className={`tv-wrap ${s.heroIn}`}>
            <div>
              <h1 className="tv-h1">About Tavron Engineers</h1>
              <p className={s.intro}>We make process equipment and turnkey plants for dairy, food and beverage producers. S. D. Samuel and S. Subramani started the company in Chennai in 2004 and still run it.</p>
              <div className={s.act}>
                <a href="contact.html" className="tv-btn tv-btn--primary">Contact us</a>
                <a href="downloads/TavronProfile.pdf" className="tv-btn tv-btn--ghost" target="_blank" rel="noopener">Company profile, PDF</a>
              </div>
            </div>
            <div className={s.people}>
              <figure>
                <img src="assets/img/team/tavron_samuel.jpg" width="203" height="283" alt="S. D. Samuel" />
                <figcaption><b>S. D. Samuel</b>Director, Technical</figcaption>
              </figure>
              <figure>
                <img src="assets/img/team/tavron_mani.jpg" width="203" height="283" alt="S. Subramani" />
                <figcaption><b>S. Subramani</b>Director, Admin</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="tv-section tv-section--surface" aria-labelledby="founders">
          <div className="tv-wrap">
            <h2 id="founders" className="tv-h2">The founders</h2>
            <div className={s.founders}>
              {founders.map(([name, role, steps]) => (
                <article key={name}>
                  <h3>{name}</h3>
                  <p className={s.role}>{role}</p>
                  <ol className={s.career}>
                    {steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="tv-section" aria-labelledby="vision">
          <div className="tv-wrap">
            <div className={s.purpose}>
              <div>
                <h2 id="vision" className="tv-h2">Vision</h2>
                <p className={s.statement}>To be known by our customers for solutions that help them be even more successful, and to be a place where passionate employees have room for creativity and entrepreneurship.</p>
              </div>
              <div>
                <h2 className="tv-h2">Mission</h2>
                <p className={s.statement}>To supply quality products and solutions that make our customers more productive and competitive, economically and with zero compromise on quality and performance.</p>
              </div>
            </div>
            <h2 className="tv-h2">Values</h2>
            <dl className={s.values}>
              {values.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
    </Site>
  );
}
