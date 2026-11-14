import { Industry } from "@/components/Industry";
import s from "@/components/Industry.module.css";
import { Ref } from "@/components/Ref";
import { Planner } from "./Planner";

// What a dairy needs to know, with the numbers sourced: FSSAI for the law, e-PG Pathshala and
// NIFTEM for the process, our brochures for our equipment. Refs are numbered as in `sources`.

const A = ({ href, children }: { href: string; children: string }) => <a href={href}>{children}</a>;

export default function Page() {
  return (
    <Industry
      slug="dairy"
      title="Dairy Plants & Equipment: FSSAI Rules, Yields, Sizing | Tavron Engineers"
      description="Plan a dairy: FSSAI licence tiers and milk grades, pasteurisation rules, paneer, ghee and powder yields, and the plants and equipment we build in Chennai."
      h1="Dairy Processing Equipment & Plants"
      intro="From chilling milk where it's collected to packing milk, curd, paneer, ghee, ice cream and powder. Here are the numbers that shape a dairy: what FSSAI requires, what your milk can yield, and the equipment each step needs."
      specs={[
        ["Plants we build", "Liquid milk, milk powder, butter and ghee, paneer, cheese, curd and yogurt, ice cream, flavoured milk, whey, casein"],
        ["Milk handled", "1,000 to 5,00,000 litres a day"],
        ["Pasteurisation", "HTST, 50 to 30,000 LPH"],
        ["Milk cooling", "Bulk milk coolers, 300 to 10,000 L"],
      ]}
      sources={[
        ["FSSAI: Food Safety and Standards (Food Products Standards and Food Additives) Regulations, 2011, sub-regulation 2.1, Dairy products and analogues", "https://www.fssai.gov.in/upload/uploadfiles/files/2_%20Chapter%202_1%20(Dairy%20products%20and%20analogues).pdf"],
        ["FSSAI: eligibility for registration, state and central licences, by kind of business", "https://fssai.gov.in/upload/uploadfiles/files/Eligibility_Kind_Business_04_05_2020.pdf"],
        ["e-PG Pathshala (UGC, INFLIBNET): Technology of Milk and Milk Products, module 19, Technology of Paneer", "https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/Food_Technology/Technology_of_Milk_and_Milk_Products/19.Technology_of_Paneer/et/2924_et_m19.pdf"],
        ["e-PG Pathshala (UGC, INFLIBNET): Technology of Milk and Milk Products, module 10, Technology of Ghee Making", "https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S000015FT/P000357/M002915/ET/1455793655ET10.pdf"],
        ["NIFTEM, PM FME scheme: Paneer Processing", "https://niftem.ac.in/newsite/pmfme/wp-content/uploads/2022/07/ppt_Paneer-Processing.pdf"],
        ["National Dairy Development Board, Technews No. 49: Effective cleaning and sanitization of dairy plants, 2. Common practices", "https://www.dairyknowledge.in/sites/default/files/technews_49.pdf"],
        ["National Dairy Development Board, Dairy Knowledge Portal: Upgradation and modernisation of dairy plants", "https://www.dairyknowledge.in/sites/default/files/5.0_infrastructure_upgradation_160517.pdf"],
      ]}
      clients={{
        title: "Dairy brands we work with",
        logos: [
          ["hatson.png", "Hatsun"],
          ["dodla.JPG", "Dodla Dairy"],
          ["heritage.jpg", "Heritage Foods"],
          ["thirumala.jpg", "Thirumala Milk"],
          ["parag.jpg", "Parag Milk Foods"],
          ["creamline-jersey.png", "Creamline Jersey"],
          ["arun.jpg", "Arun Ice Creams"],
          ["grb.jpg", "GRB"],
        ],
      }}
      faq={[
        ["Which FSSAI licence does a dairy need?", "It depends on the milk handled a day. Up to 500 litres a day, registration; from 501 to 50,000 litres a day, a state licence; above 50,000 litres a day (or 2,500 MT of milk solids a year), a central licence. FSSAI's FoSCoS portal lists the fees and the current rules; check there before you apply."],
        ["What temperature must milk be pasteurised at?", "Under FSSAI, every particle of milk heated to at least 72 °C and held for 15 seconds, or 63 °C for 30 minutes, or a combination that gives a negative phosphatase test, then cooled immediately to 4 °C or below. Our HTST pasteurizers hold at least 74 °C for 20 seconds."],
        ["What fat and SNF must toned and double toned milk have?", "Toned milk: at least 3.0% fat and 8.5% SNF. Double toned milk: at least 1.3% fat and 9.0% SNF."],
        ["How much paneer does milk give?", "Roughly 15 to 22 kg from 100 kg of milk, more from buffalo milk than cow milk, depending on the fat and the paneer's moisture. Paneer must stay within 60% moisture, with at least 50% fat on a dry basis."],
        ["How much ghee does butter or cream give?", "The creamery-butter method recovers about 92% of the milk fat as ghee, the direct-cream method about 88%, and the traditional desi method about 78%."],
        ["How is a dairy plant cleaned?", "In place, every day, in a fixed order: a lukewarm water rinse, a hot caustic wash for the protein and fat, a rinse, a hot acid wash for the milkstone, a final rinse, and hot water at 90 to 95 °C before the next run. NDDB gives caustic at 0.5 to 1% and 71 to 85 °C for heated surfaces, and nitric acid at about 0.5% and 65 °C."],
        ["How much heat does a pasteurizer recover?", "NDDB's plant studies found old pasteurizers recovering 80 to 85% of the heat and newer ones 93%: the hot pasteurised milk warms the cold raw milk coming in. Ours are built with full regeneration."],
        ["How much water does a dairy use?", "NDDB found older plants using more than two litres of water for each litre of milk, and automated liquid milk plants 0.6 to 0.7 litre."],
        ["Should the ice bank be Freon or ammonia?", "Freon suits 1,000 to 20,000 litres of milk a day; ammonia 10,000 to 5,00,000 litres a day, and more on request. Between 10,000 and 20,000 litres a day, either can work."],
        ["Can I buy one machine instead of a complete plant?", "Yes. Bulk milk coolers, pasteurizers, plate heat exchangers, tanks, pumps, CIP systems and refrigeration are supplied on their own, or as part of a complete plant."],
      ]}
      brochures={[
        ["Milk plant", "downloads/Milk%20Plant.pdf", "1.8 MB"],
        ["Milk powder plant", "downloads/Milk%20Powder%20Plant.pdf", "787 KB"],
        ["Butter & ghee plant", "downloads/Butter%20&%20Ghee%20Plant.pdf", "507 KB"],
        ["Paneer plant", "downloads/Paneer%20Plant.pdf", "881 KB"],
        ["Cheese plant", "downloads/Cheese%20Plant.pdf", "1.1 MB"],
        ["Curd plant", "downloads/Curd.pdf", "973 KB"],
        ["Ice cream plant", "downloads/Ice%20Cream%20Plant.pdf", "754 KB"],
        ["Bulk milk cooler", "downloads/Bulk%20Milk%20Cooler.pdf", "611 KB"],
      ]}
      wa="to discuss a dairy project"
    >
      <Planner />

      <section className={s.section} aria-labelledby="grades">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 className={s.h2} id="grades">Milk you can sell</h2>
            <p className={s.note}>
              The minimum fat and solids-not-fat (SNF) FSSAI sets for each grade.<Ref n={1} /> A <A href="milkprocessing.html">liquid milk plant</A> sets
              each grade with its cream separator.
            </p>
          </div>
          <table className={s.table}>
            <thead>
              <tr><th scope="col">Milk</th><th scope="col">Fat, minimum</th><th scope="col">SNF, minimum</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Full cream</th><td>6.0%</td><td>9.0%</td></tr>
              <tr><th scope="row">Standardised</th><td>4.5%</td><td>8.5%</td></tr>
              <tr><th scope="row">Toned</th><td>3.0%</td><td>8.5%</td></tr>
              <tr><th scope="row">Double toned</th><td>1.3%</td><td>9.0%</td></tr>
              <tr><th scope="row">Skimmed</th><td>0.5% at most</td><td>8.7%</td></tr>
              <tr className={s.group}><th scope="rowgroup" colSpan={3}>Milk as it comes from the animal</th></tr>
              <tr><th scope="row">Buffalo</th><td>5.0%</td><td>9.0%</td></tr>
              <tr><th scope="row">Cow</th><td>3.2%</td><td>8.3%</td></tr>
              <tr><th scope="row">Mixed</th><td>4.5%</td><td>8.5%</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} aria-labelledby="heat">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 className={s.h2} id="heat">The temperatures that matter</h2>
            <p className={s.note}>What the law sets for milk, and what good practice uses for paneer and ghee.</p>
          </div>
          <table className={s.table}>
            <thead>
              <tr><th scope="col">Step</th><th scope="col">Temperature and time</th><th scope="col">Equipment</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Pasteurising milk</th><td>At least 72 °C for 15 seconds, or 63 °C for 30 minutes<Ref n={1} /></td><td><A href="pasteurisers.html">HTST pasteurizers</A>, holding at least 74 °C for 20 seconds</td></tr>
              <tr><th scope="row">After pasteurising</th><td>Cooled at once to 4 °C or below<Ref n={1} /></td><td><A href="RefrigerationEquipments.html">Ice banks</A></td></tr>
              <tr><th scope="row">Paneer: heating the milk</th><td>85 to 90 °C, held 5 minutes<Ref n={5} /></td><td><A href="PaneerProcessing.html">Milk heating skid</A></td></tr>
              <tr><th scope="row">Paneer: coagulating</th><td>About 70 °C, with a 1% citric acid solution at the same temperature<Ref n={5} /></td><td><A href="PaneerProcessing.html">Coagulation tanks</A></td></tr>
              <tr><th scope="row">Paneer: storing</th><td>5 to 8 °C, vacuum packed<Ref n={5} /></td><td><A href="PaneerProcessing.html">Cold store</A></td></tr>
              <tr><th scope="row">Ghee: settling melted butter</th><td>About 80 °C for several hours, which drains about 74% of the butter&apos;s water before boiling<Ref n={4} /></td><td><A href="ButterProcessing.html">Melting vat and settling tank</A></td></tr>
              <tr><th scope="row">Ghee: clarifying</th><td>110 to 120 °C; 120 to 140 °C in south India<Ref n={4} /></td><td><A href="gheeprocessing.html">Ghee boilers</A></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} aria-labelledby="products">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 className={s.h2} id="products">What the products must meet</h2>
            <p className={s.note}>FSSAI&apos;s composition standards<Ref n={1} />, which the plant has to make every batch to.</p>
          </div>
          <table className={s.table}>
            <thead>
              <tr><th scope="col">Product</th><th scope="col">FSSAI standard</th><th scope="col">Plant</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Paneer</th><td>Moisture 60% at most; milk fat at least 50% of the dry matter</td><td><A href="PaneerProcessing.html">Paneer</A></td></tr>
              <tr><th scope="row">Ghee</th><td>Milk fat at least 99.5%; moisture 0.5% at most</td><td><A href="gheeprocessing.html">Ghee</A></td></tr>
              <tr><th scope="row">Table butter</th><td>Milk fat at least 80%; moisture 16% at most</td><td><A href="ButterProcessing.html">Butter and ghee</A></td></tr>
              <tr><th scope="row">Skimmed milk powder</th><td>Moisture 5% at most; milk fat 1.5% at most</td><td><A href="milkpowder.html">Milk powder</A></td></tr>
              <tr><th scope="row">Ice cream</th><td>Milk fat at least 10%; total solids at least 36%; milk protein at least 3.5%; at least 525 g a litre</td><td><A href="IcecreamProcessing.html">Ice cream</A></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} aria-labelledby="cleaning">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 className={s.h2} id="cleaning">Cleaning the plant</h2>
            <p className={s.note}>
              Milk leaves protein, fat and minerals behind, and no single wash removes all three: caustic takes the protein and fat,
              acid the minerals. Processing equipment is cleaned every day. This is the usual cycle, as NDDB sets it out;<Ref n={6} /> your
              chemical supplier&apos;s instructions come first.
            </p>
            <p className={s.how}>
              Our <A href="cipsystem.html">CIP systems</A> hold the rinse water, caustic, acid and hot water in one to four or more tanks,
              and measure flow and conductivity so each wash is the same as the last.
            </p>
          </div>
          <table className={s.table}>
            <thead>
              <tr><th scope="col">Step</th><th scope="col">Strength, temperature and time</th><th scope="col">What it does</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Pre-rinse</th><td>Water at about 45 °C, never above 60 °C, straight after the run</td><td>Takes out up to 90% of the residue; hotter water would coagulate the protein</td></tr>
              <tr><th scope="row">Caustic wash</th><td>0.5 to 1%, at 71 to 85 °C for 15 to 30 minutes on heated surfaces; 57 to 71 °C for 10 to 20 minutes on cold ones</td><td>Removes protein and fat; the solution is collected and used again</td></tr>
              <tr><th scope="row">Rinse</th><td>Hot water, until it runs at pH 8.5 to 9.0</td><td>Clears the caustic; kept for the next pre-rinse</td></tr>
              <tr><th scope="row">Acid wash</th><td>Nitric acid at about 0.5%, or phosphoric at about 2%, at around 65 °C for 5 to 20 minutes</td><td>Removes milkstone and water scale</td></tr>
              <tr><th scope="row">Final rinse</th><td>Water, until it runs at pH 6 to 6.5</td><td>Clears the acid</td></tr>
              <tr><th scope="row">Before the next run</th><td>Hot water at 90 to 95 °C for 15 minutes, 85 °C at the outlet</td><td>Sanitises the line just before milk enters it</td></tr>
              <tr className={s.group}><th scope="rowgroup" colSpan={3}>Typical settings by equipment</th></tr>
              <tr><th scope="row">Pipes and milk tanks</th><td>Caustic 0.5% at 75 °C for 10 minutes; acid 0.3% at 65 °C for 5 minutes</td><td>Equipment that only handles cold milk needs the lighter wash</td></tr>
              <tr><th scope="row">Pasteurizers</th><td>Caustic 1% at 75 °C for 30 minutes; acid 0.7% at 65 °C for 20 minutes</td><td>Where milk has been heated, the wash is stronger and longer</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} aria-labelledby="losses">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 className={s.h2} id="losses">Where a dairy loses milk, heat and water</h2>
            <p className={s.note}>
              What NDDB found when it studied older dairy plants, and what it measured in upgraded ones.<Ref n={7} /> Each line is
              something to check in your own plant before you buy anything.
            </p>
            <p className={s.how}>
              Ours: <A href="pasteurisers.html">HTST pasteurizers</A> with full regeneration, <A href="cipsystem.html">CIP</A> on PLC,{" "}
              <A href="automation.html">automation</A> and <A href="RefrigerationEquipments.html">refrigeration</A>, new or fitted to an
              existing plant.
            </p>
          </div>
          <table className={s.table}>
            <thead>
              <tr><th scope="col">Where</th><th scope="col">What NDDB found</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Heat recovery</th><td>Old pasteurizers recover 80 to 85% of the heat; newer ones 93%</td></tr>
              <tr><th scope="row">Pasteurising too hot</th><td>Up to 84 °C in some plants, which fouls the plates: more stoppages, more cleaning, more steam</td></tr>
              <tr><th scope="row">Cleaning by hand</th><td>Without automatic CIP the settings drift, and both hygiene and heat transfer suffer</td></tr>
              <tr><th scope="row">Milk left in the lines</th><td>Without rinse recovery about 0.25% of the milk solids go down the drain, and raise the load on the effluent plant</td></tr>
              <tr><th scope="row">Milk solids overall</th><td>An automated liquid milk plant loses 0.6 to 0.8%</td></tr>
              <tr><th scope="row">Water</th><td>Older plants use more than 2 litres for each litre of milk; an automated liquid milk plant 0.6 to 0.7 litre</td></tr>
              <tr><th scope="row">Steam condensate</th><td>Often drained, not returned; every 6 °C rise in boiler feed water cuts the fuel bill by 1%</td></tr>
              <tr><th scope="row">Chilled water pumps</th><td>Run flat out whatever the load; variable speed drives save 15 to 20% of their power</td></tr>
              <tr><th scope="row">Records</th><td>Critical process readings often go unrecorded; an automated plant reports them every 15 minutes</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} aria-labelledby="start">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 className={s.h2} id="start">Where to start</h2>
            <p className={s.note}>From where your dairy is today to the plant or machine that fits.</p>
          </div>
          <table className={s.table}>
            <tbody>
              <tr><th scope="row">You collect milk from farmers</th><td><A href="bulkCoolers.html">Bulk milk coolers</A>, 300 to 10,000 L, to chill milk where it&apos;s collected</td></tr>
              <tr><th scope="row">You&apos;re starting a dairy</th><td>A <A href="milkprocessing.html">liquid milk plant</A>, from reception to pouch packing</td></tr>
              <tr><th scope="row">You want more from the same milk</th><td><A href="CurdYogurtProcessing.html">Curd and yogurt</A>, <A href="PaneerProcessing.html">paneer</A>, <A href="ButterProcessing.html">butter and ghee</A>, <A href="IcecreamProcessing.html">ice cream</A>, <A href="FlavouredMilkProcessing.html">flavoured milk</A>, <A href="CheeseProcessing.html">cheese</A></td></tr>
              <tr><th scope="row">You have surplus milk</th><td>A <A href="milkpowder.html">milk powder plant</A></td></tr>
              <tr><th scope="row">You have whey or skim milk to use</th><td><A href="whey.html">Whey processing</A> and <A href="Casine.html">casein</A> plants</td></tr>
              <tr><th scope="row">Your plant needs an upgrade</th><td><A href="automation.html">Automation</A>, <A href="cipsystem.html">CIP</A> and <A href="RefrigerationEquipments.html">refrigeration</A>; we start by studying where the line loses time, yield or heat</td></tr>
              <tr><th scope="row">You need one machine</th><td><A href="tanks.html">Tanks and silos</A>, <A href="pumps.html">pumps</A>, <A href="pasteurisers.html">pasteurizers</A>, <A href="plateheat.html">plate heat exchangers</A>, <A href="evaporators.html">evaporators</A>, <A href="spray.html">spray dryers</A></td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </Industry>
  );
}
