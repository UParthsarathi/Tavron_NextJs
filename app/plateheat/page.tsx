import { Extra, Product } from "@/components/Product";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title="Plate Heat Exchanger Manufacturer in Chennai, India | Tavron Engineers"
      description="Gasketed and semi-welded plate heat exchangers for inline heating, cooling and pasteurising of milk, juice and food liquids, 50 to 30,000 LPH. Made in Chennai."
      ogType="product"
      ogDescription="Gasketed and semi-welded plate heat exchangers for inline heating, cooling and pasteurising of milk, juice and food liquids, 50 to 30,000 LPH."
      path="plateheat.html"
      image="assets/img/projects/MilkProcessing/milkpro1b.jpg"
      active="menu_plateheat"
      wa="a quotation for a plate heat exchanger"
    >
      <Product
        name="Plate heat exchangers"
        category="Plate heat exchanger"
        intro="Gasketed plate heat exchangers that heat, cool and pasteurise milk, ice cream mix, juice and other liquids inline, as they flow. From 50 to 30,000 LPH, with semi-welded versions for refrigerant."
        photo={["assets/img/projects/MilkProcessing/milkpro1b.jpg", 700, 791, "Skid-mounted plate heat exchanger pasteurisers with balance tanks and pumps on the shop floor"]}
        facts={[["Capacity", "50 to 30,000 LPH"], ["Area per plate", "0.04 to 0.8 m²"], ["Plates", "SS 304, 316, 316L, titanium"], ["Cleaning", "CIP"]]}
        range={{
          title: "Two ways to build one",
          table: {
            head: ["Type", "For", "Construction"],
            rows: [
              ["Gasketed, in a battery", "All kinds of fluids; wide-gap plates for products with suspended solids", "Frame of SS clad or carbon steel"],
              ["Semi-welded", "Condensing and evaporating refrigerant; the low hold-up volume means less refrigerant in the system", "Plate pairs laser-welded on the refrigerant side, with no channel gasket there"],
            ],
          },
        }}
        stories={[
          {
            title: "Why heat through plates",
            text: [
              "Product and medium flow on either side of thin corrugated plates, so heat moves through a large surface with a high heat-transfer coefficient. The product can be brought close to the temperature of the medium, and little product sits inside the exchanger at any time.",
              "In a pasteurizer, the hot pasteurised product can warm the cold incoming product in a regeneration section, so less heating and cooling is needed. That makes plates the usual choice across the food industry for milk, ice cream mix and similar products.",
            ],
          },
          {
            title: "Choosing plates and gaskets",
            text: [
              "The flow and the temperatures on both sides decide the heat load, and from that the plate area. High-theta plates give more heat transfer but more pressure drop; low-theta plates give less of both. Products with fibre, pulp or suspended solids need wide-gap plates, and very thick products may suit a tubular exchanger better.",
              "SS 304 suits most food duty, SS 316 or 316L salty or acidic products, and titanium high-chloride liquids such as brine. Gaskets are nitrile, EPDM or Viton, chosen for the temperature and the cleaning chemicals, and fitted without glue.",
            ],
            cta: ["Send us the duty", "contact.html"],
          },
          {
            title: "Cleaning and re-gasketing",
            text: [
              "The exchanger is cleaned in place by circulating caustic and acid fast enough to scrub the plates. Deposits build up fastest in the hottest section; if the medium has to run hotter to hold the product temperature, the plates need cleaning.",
              "Gaskets are the parts that wear. Open the pack at intervals and replace any that are cracked or hard; ours are glue-free, so re-gasketing needs no adhesive. When closing the pack, tighten the bolts evenly to the specified length, as over-tightening damages plates and gaskets.",
            ],
          },
        ]}
        specs={[
          ["Capacity", "50 to 30,000 LPH"],
          ["Duty", "Inline heating, cooling and pasteurising; instant chilling and heating of beverage, food and chemical products"],
          ["Plates", "SS 304, SS 316, SS 316L or titanium; other alloys on request"],
          ["Plate size", "0.04 to 0.8 m² each"],
          ["Plate pattern", "High-theta, low-theta or wide-gap"],
          ["Gaskets", "Nitrile (NBR), EPDM or Viton, chosen for the temperature; glue-free"],
          ["Frame", "SS clad or carbon steel, multi-bolt tightening"],
          ["Feet", "Adjustable ball feet"],
          ["Operation", "Manual or automatic"],
          ["Control", "PID or PLC, SCADA option"],
          ["Mounting", "Skid or floor"],
          ["Cleaning", "CIP"],
        ]}
        faq={[
          ["Plate or tubular for juice with pulp?", "Plates with wide gaps handle products with suspended solids. For very thick products, concentrates or large fibres, a tubular exchanger is usually the better choice."],
          ["What is a semi-welded plate heat exchanger for?", "Condensing and evaporating refrigerant. Plate pairs are laser-welded on the refrigerant side, so there is no gasket there."],
          ["What do you need from me for a quotation?", "The product and anything in it, the flow rate in LPH, the inlet and outlet temperatures on both sides, the heating or cooling medium on site, and the pressure drop allowed."],
        ]}
        files={[
          ["Plate and tubular heat exchangers", "downloads/PHE.pdf", "854 KB"],
          ["Heat exchangers for food, dairy, fruit pulp and beverages", "downloads/PHEPasturiser.pdf", "12.0 MB"],
        ]}
        related={[
          ["Tubular heat exchangers", "tubularheat.html"],
          ["HTST pasteurizers", "pasteurisers.html"],
          ["CIP systems", "cipsystem.html"],
        ]}
      >
        <Extra title="Parts of a plate heat exchanger">
        <figure className="tv-sheet" aria-labelledby="phe-sheet-title">
          <div className="tv-sheet__zones" aria-hidden="true">
            <span style={{"left":"16.6%","top":"2px"}}>1</span>
            <span style={{"left":"33.3%","top":"2px"}}>2</span>
            <span style={{"left":"50%","top":"2px"}}>3</span>
            <span style={{"left":"66.6%","top":"2px"}}>4</span>
            <span style={{"left":"83.3%","top":"2px"}}>5</span>
            <span style={{"left":"3px","top":"25%"}}>A</span>
            <span style={{"left":"3px","top":"50%"}}>B</span>
            <span style={{"left":"3px","top":"75%"}}>C</span>
            <span style={{"right":"3px","top":"25%"}}>A</span>
            <span style={{"right":"3px","top":"50%"}}>B</span>
            <span style={{"right":"3px","top":"75%"}}>C</span>
          </div>
          <div className="tv-sheet__in">
            <div className="tv-sheet__draw">
              <p className="tv-sheet__hint">Scroll sideways to see the whole drawing.</p>
              <svg viewBox="0 0 1200 510" role="img" aria-labelledby="phe-svg-t phe-svg-d">
                <title id="phe-svg-t">General arrangement of a plate heat exchanger</title>
                <desc id="phe-svg-d">Front view of one plate with its chevron pattern, gasket and four ports, and a side view of the frame, plate pack, pressure plate, tightening bolts and support column. Product flows across this plate between the two left ports; the heating or cooling medium flows the other way on the next plate. Numbered balloons match the parts list.</desc>
                <defs>
                  <pattern id="phe-pack" width="7" height="10" patternUnits="userSpaceOnUse">
                    <rect width="7" height="10" fill="#EEF3F6"></rect>
                    <path d="M3.5 0 V10" stroke="#3f5468" strokeWidth="1.1"></path>
                  </pattern>
                  <clipPath id="phe-field"><rect x="116" y="150" width="188" height="200"></rect></clipPath>
                  <marker id="phe-a-p" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#00AEEF"></path></marker>
                  <marker id="phe-a-h" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#D9731A"></path></marker>
                  <marker id="phe-a-d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 1.5 L10 5 L0 8.5 Z" fill="#7A8C9B"></path></marker>
                </defs>
                <path className="tv-dw-cl" d="M210 26 V474 M104 100 H316 M104 400 H316"></path>
                <rect className="tv-dw-f" x="90" y="40" width="240" height="420" rx="18"></rect>
                <rect className="tv-dw-t" x="104" y="54" width="212" height="392" rx="12"></rect>
                <g clipPath="url(#phe-field)" className="tv-dw-t"><path d="M116 150 L210 172 L304 150 M116 164 L210 186 L304 164 M116 178 L210 200 L304 178 M116 192 L210 214 L304 192 M116 206 L210 228 L304 206 M116 220 L210 242 L304 220 M116 234 L210 256 L304 234 M116 248 L210 270 L304 248 M116 262 L210 284 L304 262 M116 276 L210 298 L304 276 M116 290 L210 312 L304 290 M116 304 L210 326 L304 304 M116 318 L210 340 L304 318 M116 332 L210 354 L304 332"></path></g>
                <rect className="tv-dw-t" x="116" y="150" width="188" height="200"></rect>
                <circle className="tv-dw-l" cx="150" cy="100" r="26" fill="#fff"></circle>
                <circle className="tv-dw-l" cx="150" cy="400" r="26" fill="#fff"></circle>
                <circle className="tv-dw-l" cx="270" cy="100" r="26" fill="#fff"></circle>
                <circle className="tv-dw-l" cx="270" cy="400" r="26" fill="#fff"></circle>
                <circle className="tv-dw-t" cx="270" cy="100" r="35"></circle>
                <circle className="tv-dw-t" cx="270" cy="400" r="35"></circle>
                <path className="tv-dw-prod tv-dw-trace" pathLength="1" d="M150 128 V160 L196 186 V314 L150 340 V372" markerEnd="url(#phe-a-p)"></path>
                <path className="tv-dw-heat tv-dw-after" d="M270 372 V340 L226 314 V186 L270 160 V128" markerEnd="url(#phe-a-h)"></path>
                <text className="tv-dw-view" x="210" y="500">Plate, front view</text>
                <path className="tv-dw-proj" d="M330 100 H470 M330 400 H470"></path>
                <path className="tv-dw-dim" d="M520 48 V18 M1144 48 V18"></path>
                <path className="tv-dw-dim" d="M524 26 H1140" markerStart="url(#phe-a-d)" markerEnd="url(#phe-a-d)"></path>
                <text className="tv-dw-note" x="832" y="20" style={{"paintOrder":"stroke","stroke":"#fff","strokeWidth":"6px"}}>Length to suit the duty</text>
                <rect className="tv-dw-f" x="482" y="88" width="38" height="24"></rect>
                <rect className="tv-dw-f" x="472" y="80" width="10" height="40"></rect>
                <rect className="tv-dw-f" x="482" y="388" width="38" height="24"></rect>
                <rect className="tv-dw-f" x="472" y="380" width="10" height="40"></rect>
                <path className="tv-dw-cl" d="M462 100 H530 M462 400 H530"></path>
                <rect className="tv-dw-f" x="520" y="50" width="36" height="380"></rect>
                <rect className="tv-dw-f" x="506" y="430" width="64" height="9"></rect>
                <rect className="tv-dw-f" x="556" y="56" width="560" height="14"></rect>
                <rect className="tv-dw-f" x="556" y="414" width="560" height="12"></rect>
                <rect x="556" y="92" width="290" height="302" fill="url(#phe-pack)" stroke="#0a1a2a" strokeWidth="1.8"></rect>
                <rect className="tv-dw-f" x="846" y="84" width="34" height="318"></rect>
                <path className="tv-dw-l" d="M556 81 H922 M556 405 H922"></path>
                <rect className="tv-dw-f" x="880" y="74" width="12" height="14"></rect>
                <rect className="tv-dw-f" x="880" y="398" width="12" height="14"></rect>
                <rect className="tv-dw-f" x="1116" y="50" width="28" height="390"></rect>
                <rect className="tv-dw-f" x="1104" y="440" width="52" height="9"></rect>
                <path className="tv-dw-prod tv-dw-after" d="M430 400 H466" markerEnd="url(#phe-a-p)"></path>
                <path className="tv-dw-prod tv-dw-after" d="M466 100 H430" markerEnd="url(#phe-a-p)"></path>
                <text className="tv-dw-view" x="832" y="500">Side view</text>
                <g className="tv-dw-ball">
                  <path className="tv-dw-lead" d="M74 250 H168"></path>
                  <circle className="tv-dw-dot" cx="168" cy="250" r="2.6"></circle>
                  <circle cx="59" cy="250" r="15"></circle>
                  <text x="59" y="250">1</text>
                  <path className="tv-dw-lead" d="M376 300 H318"></path>
                  <circle className="tv-dw-dot" cx="318" cy="300" r="2.6"></circle>
                  <circle cx="391" cy="300" r="15"></circle>
                  <text x="391" y="300">2</text>
                  <path className="tv-dw-lead" d="M447 191 L530 214"></path>
                  <circle className="tv-dw-dot" cx="530" cy="214" r="2.6"></circle>
                  <circle cx="433" cy="187" r="15"></circle>
                  <text x="433" y="187">3</text>
                  <path className="tv-dw-lead" d="M700 453 V300"></path>
                  <circle className="tv-dw-dot" cx="700" cy="300" r="2.6"></circle>
                  <circle cx="700" cy="468" r="15"></circle>
                  <text x="700" y="468">4</text>
                  <path className="tv-dw-lead" d="M948 455 L912 406"></path>
                  <circle className="tv-dw-dot" cx="912" cy="406" r="2.6"></circle>
                  <circle cx="958" cy="468" r="15"></circle>
                  <text x="958" y="468">5</text>
                  <path className="tv-dw-lead" d="M1170 394 L1150 441"></path>
                  <circle className="tv-dw-dot" cx="1150" cy="441" r="2.6"></circle>
                  <circle cx="1176" cy="380" r="15"></circle>
                  <text x="1176" y="380">6</text>
                </g>
              </svg>
              <ul className="tv-sheet__legend">
                <li>
                  <i></i>
                  Product
                </li>
                <li>
                  <i className="is-heat"></i>
                  Heating or cooling medium, on the next plate
                </li>
              </ul>
            </div>
            <div className="tv-sheet__foot">
              <table className="tv-parts">
                <thead>
                  <tr>
                    <th scope="col" className="tv-parts__no">No.</th>
                    <th scope="col">Part</th>
                    <th scope="col">Specification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="tv-parts__no"><span>1</span></td>
                    <th scope="row">Plate</th>
                    <td>SS&nbsp;304, SS&nbsp;316 or titanium; other alloys on request. 0.04 to 0.8&nbsp;m² each</td>
                  </tr>
                  <tr>
                    <td className="tv-parts__no"><span>2</span></td>
                    <th scope="row">Gasket</th>
                    <td>NBR or EPDM, glue-free</td>
                  </tr>
                  <tr>
                    <td className="tv-parts__no"><span>3</span></td>
                    <th scope="row">Frame</th>
                    <td>SS clad or carbon steel</td>
                  </tr>
                  <tr>
                    <td className="tv-parts__no"><span>4</span></td>
                    <th scope="row">Plate pack</th>
                    <td>High-theta or low-theta plates; wide-gap plates for products with suspended solids</td>
                  </tr>
                  <tr>
                    <td className="tv-parts__no"><span>5</span></td>
                    <th scope="row">Tightening</th>
                    <td>Multi-bolt</td>
                  </tr>
                  <tr>
                    <td className="tv-parts__no"><span>6</span></td>
                    <th scope="row">Feet</th>
                    <td>Adjustable ball feet</td>
                  </tr>
                </tbody>
              </table>
              <dl className="tv-tblock">
                <div className="tv-tblock__title">
                  <dt>Title</dt>
                  <dd id="phe-sheet-title">Plate heat exchanger</dd>
                </div>
                <div>
                  <dt>Capacity</dt>
                  <dd>50 to 30,000 LPH</dd>
                </div>
                <div>
                  <dt>Cleaning</dt>
                  <dd>CIP</dd>
                </div>
                <div>
                  <dt>Operation</dt>
                  <dd>Manual or automatic</dd>
                </div>
                <div>
                  <dt>Control</dt>
                  <dd>PID or PLC, SCADA option</dd>
                </div>
                <div>
                  <dt>Mounting</dt>
                  <dd>Skid or floor</dd>
                </div>
                <div>
                  <dt>Scale</dt>
                  <dd>Not to scale</dd>
                </div>
                <div className="tv-tblock__wide">
                  <dt>Made by</dt>
                  <dd>Tavron Engineers, Chennai. ISO&nbsp;9001:2015</dd>
                </div>
              </dl>
            </div>
          </div>
        </figure>
        </Extra>
      </Product>
    </Site>
  );
}
