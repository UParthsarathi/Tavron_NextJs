import { Site } from "@/components/Site";
import s from "./Why.module.css";

// Why Tavron answers the questions a plant buyer asks before choosing a supplier, each with evidence
// rather than adjectives. It does not repeat Home's five stages or client logos.
// Sources: the company profile (downloads/TavronProfile.pdf) for the projects and pump output;
// tavron.net "Company facts" for the factory areas; the product pages for capacities.

// [equipment, one fact, page]
const made: [string, string, string][] = [
  ["Plate heat exchangers and pasteurisers", "50 to 30,000 LPH", "plateheat.html"],
  ["Stainless steel centrifugal pumps", "About 500 a year", "pumps.html"],
  ["Bulk milk coolers", "Laser-welded dimple evaporator plates", "bulkCoolers.html"],
  ["Evaporators", "Falling film and forced circulation", "evaporators.html"],
  ["Spray dryers", "Milk, gum arabic and chemicals", "spray.html"],
  ["Tanks and vessels", "SS 304 and SS 316", "tanks.html"],
];

const facts = [
  ["Factory", "20,000 sq ft"],
  ["Shop floor", "5,500 sq ft"],
  ["Since", "2004"],
  ["Quality", "ISO 9001:2015"],
];

// "Some of our turnkey projects" in the company profile. The profile spells the third customer
// "Dindugal Dairy Famrs"; Tavron to confirm the name.
const projects = [
  ["Mahalakshmi Dairy, Coimbatore", "Four-effect evaporator, 6,000 LPH"],
  ["Saravana Foods", "Double-effect evaporator, 1,500 LPH"],
  ["Winner Dairy", "Double-effect evaporator, 1,500 LPH"],
  ["Dindigul Dairy Farms", "Evaporator and dryer for whey products"],
  ["Windsor Satyam, Chennai", "16 falling film and forced circulation evaporators, concentrating RO reject in an effluent treatment plant"],
];

const after = [
  "Installation and commissioning",
  "Operator training",
  "On-site support and user manuals",
  "Maintenance contracts, resident or on call",
  "Replacement of worn equipment",
  "Upgrades of controls and software",
];

// Exports are from Tavron's IndiaMART and TradeIndia listings (December 2026); Tavron to confirm.
// map frame: longitude -130..130, latitude 50..-20, on a 1000 x 300 box
const at = (lon: number, lat: number) => [((lon + 130) / 260) * 1000, ((50 - lat) / 70) * 300];
const home = at(80.27, 13.08);
// [country, lon, lat, label side]
const reach: [string, number, number, "l" | "r"][] = [
  ["Nepal", 85.3, 27.7, "l"],
  ["Bangladesh", 90.4, 23.8, "r"],
  ["Kenya", 36.8, -1.3, "l"],
  ["Malawi", 33.8, -13.96, "l"],
  ["United States", -95, 38, "r"],
];
const arc = (x: number, y: number) => {
  const [hx, hy] = home;
  const lift = Math.hypot(x - hx, y - hy) * 0.3;
  // the long route to the US would leave the frame: keep its curve's top inside
  return `M${hx},${hy} Q${(hx + x) / 2},${Math.max(Math.min(hy, y) - lift, -60)} ${x},${y}`;
};

export default function Page() {
  return (
    <Site
      title="Why Tavron | Process Equipment and Turnkey Plants, Chennai"
      description="What to check before choosing a process equipment supplier: Tavron makes its heat exchangers, pumps, evaporators and dryers in its own 20,000 sq ft Chennai factory, and supports plants after handover."
      path="why.html"
      image="assets/img/projects/evaporatorplant.jpg"
      active="menu_why"
    >
      <main id="main" className={s.page}>
        <section className={s.hero}>
          <div className={`tv-wrap ${s.heroIn}`}>
            <div>
              <h1 className="tv-h1">Why Tavron</h1>
              <p className={s.intro}>What to check before you choose a process equipment supplier, and where we stand on each.</p>
              <div className={s.act}>
                <a href="contact.html" className="tv-btn tv-btn--primary">Contact us</a>
                <a href="downloads/TavronProfile.pdf" className="tv-btn tv-btn--ghost" target="_blank" rel="noopener">Company profile, PDF</a>
              </div>
            </div>
            <div>
              <dl className={s.facts}>
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" className={s.cert} data-lightbox="assets/img/about-certificate.png">View the ISO certificate</button>
            </div>
          </div>
        </section>

        <section className="tv-section tv-section--surface" aria-labelledby="made">
          <div className={`tv-wrap ${s.split}`}>
            <div>
              <h2 id="made" className="tv-h2">We make the critical equipment ourselves</h2>
              <p>Heat exchangers, pumps, evaporators and dryers decide how a plant performs. Ours are built in our own Chennai factory, so one company answers for them.</p>
            </div>
            <ul className={s.made}>
              {made.map(([name, fact, href]) => (
                <li key={name}>
                  <a href={href}>{name}</a>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="tv-section" aria-labelledby="built">
          <div className={`tv-wrap ${s.split}`}>
            <div>
              <h2 id="built" className="tv-h2">Plants we have built</h2>
              <p>A few of the projects we have commissioned.</p>
              <p><a href="clients.html">All our clients</a></p>
            </div>
            <table className={s.projects}>
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">What we built</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(([who, what]) => (
                  <tr key={who}>
                    <th scope="row">{who}</th>
                    <td>{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="tv-section tv-section--surface" aria-labelledby="after">
          <div className={`tv-wrap ${s.split}`}>
            <div>
              <h2 id="after" className="tv-h2">One company for the plant's whole life</h2>
              <p>Design, manufacture, installation and commissioning under one contract. After handover, we keep supporting the plant.</p>
            </div>
            <ul className={s.after}>
              {after.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </section>

        <section className="tv-section" aria-labelledby="reach">
          <div className="tv-wrap">
            <h2 id="reach" className="tv-h2">Where our equipment runs</h2>
            <p className={s.reachText}>Across India, and exported to Nepal, Bangladesh, Kenya, Malawi and the United States.</p>
            <svg className={s.map} viewBox="0 0 1000 300" role="img" aria-label="Map: lines from Chennai to Nepal, Bangladesh, Kenya, Malawi and the United States">
              <g className={s.grid}>
                {[-120, -90, -60, -30, 0, 30, 60, 90].map((lon) => {
                  const [x] = at(lon, 0);
                  return <line key={lon} x1={x} y1="0" x2={x} y2="300" />;
                })}
                {[40, 20, 0, -20].map((lat) => {
                  const [, y] = at(0, lat);
                  return <line key={lat} x1="0" y1={y} x2="1000" y2={y} className={lat === 0 ? s.equator : undefined} />;
                })}
              </g>
              {reach.map(([name, lon, lat, side]) => {
                const [x, y] = at(lon, lat);
                return (
                  <g key={name}>
                    <path d={arc(x, y)} className={s.route} />
                    <circle cx={x} cy={y} r="5" className={s.dot} />
                    <text x={side === "l" ? x - 12 : x + 12} y={y + 5} textAnchor={side === "l" ? "end" : "start"}>{name}</text>
                  </g>
                );
              })}
              <circle cx={home[0]} cy={home[1]} r="13" className={s.ring} />
              <circle cx={home[0]} cy={home[1]} r="6" className={s.home} />
              <text x={home[0] + 18} y={home[1] + 22} className={s.homeLabel}>Chennai</text>
            </svg>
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
