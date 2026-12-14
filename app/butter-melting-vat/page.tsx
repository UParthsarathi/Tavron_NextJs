import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: the butter melting vat section of Tavron's butter and ghee plant brochure
// (downloads/Butter & Ghee Plant.pdf); Tavron sent no Word file for this item. Process facts: e-PG
// Pathshala, "Technology of ghee making" (ebooks.inflibnet.ac.in): butter is melted in a butter
// melter and pumped to the ghee boiler; pre-stratification at about 80 °C, held for several hours,
// drains about 74% of the water. Steam saved is worked out: water not boiled × 2,257 kJ/kg ÷ 2,133
// kJ/kg from steam at 3 bar. {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/projects/butter-processing/";

export default function Page() {
  return (
    <Site
      title="Butter Melting Vat Manufacturer in Chennai, India | Tavron Engineers"
      description="Stainless-steel butter melting vats from 100 to 5,000 litres with hot-water jacket, agitator and steam control. Melt butter gently and drain its water before the ghee boiler."
      ogType="product"
      path="butter-melting-vat.html"
      image={`${dir}ButterMeltingVAT.jpg`}
      active="menu_butterMeltingVat"
      wa="a quotation for a butter melting vat"
    >
      <Product
        name="Butter melting vat"
        category="Butter melting vat"
        intro="Stainless-steel vats that melt butter gently in a hot-water jacket before it goes to the ghee boiler, from 100 to 5,000 litres. An agitator speeds up melting, and a steam valve keeps the hot water at the temperature set."
        photo={[`${dir}ButterMeltingVAT.jpg`, 500, 397, "Rectangular stainless-steel butter melting vat with lid and agitator drive"]}
        facts={[["Capacity", "100 to 5,000 L"], ["Material", "SS 304 or SS 316"], ["Heating", "Hot water, steam-controlled"], ["Jacket", "Laser-welded dimple, optional"]]}
        range={{
          title: "What draining the serum saves",
          lead: "Melted butter held still at about 80 °C settles, and the watery serum at the bottom can be drained off before the ghee boiler ever sees it. Every kilogram drained is a kilogram the boiler doesn't have to boil away.",
          table: {
            head: ["Butter per batch", "Water drained", "Steam saved in the ghee boiler"],
            rows: [
              ["100 kg", "about 12 kg", "about 13 kg"],
              ["500 kg", "about 60 kg", "about 65 kg"],
              ["1,000 kg", "about 120 kg", "about 125 kg"],
              ["2,000 kg", "about 235 kg", "about 250 kg"],
              ["5,000 kg", "about 590 kg", "about 625 kg"],
            ],
          },
          note: "Worked out for butter with 16% water, of which about 74% drains off as serum (e-PG Pathshala, Technology of ghee making), and steam at 3 bar. White butter with more water saves more. {{Can the vat hold melted butter at about 80 °C and drain the serum from the bottom?}}",
        }}
        stories={[
          {
            title: "Why melt butter on its own",
            text: [
              "Ghee is made by boiling the water out of butter and browning its curd, but solid butter heats unevenly: the layer against a hot wall scorches long before the middle softens. In the creamery butter method the butter is first melted in a butter melter and then pumped to the ghee boiler, so the boiler starts every batch with a liquid it can heat evenly, and isn't tied up melting.",
              "The vat melts with hot water rather than steam. Steam at 3 bar condenses at about 144 °C, hot enough to brown milk solids stuck to the wall; water in the jacket stays below boiling, so the butter warms through without burning. The agitator breaks up the blocks and keeps the melted butter moving over the warm wall, and the steam control valve holds the water at the temperature set.",
            ],
          },
          {
            title: "Draining water before the boiler",
            text: [
              "The vat can do more than melt. Heated to about 80 °C and left still for several hours, melted butter settles into three layers: a light scum on top, fat in the middle and watery serum at the bottom. Draining the serum from the bottom removes about 74% of the water in white butter before it reaches the boiler. Dairy courses teach this as the pre-stratification method (e-PG Pathshala, Technology of ghee making).",
              "Boiling off water is most of a ghee boiler's work, so draining it first saves steam and boiler time: the table above shows how much. The same course notes give ghee of lower acidity as a second benefit. If you make ghee in large batches every day, it is worth planning the melting vat and its bottom outlet for this from the start.",
            ],
          },
          {
            title: "Size and build",
            text: [
              "Size the vat to the ghee boiler it feeds, so one melted batch fills one boiler batch and neither waits for the other. {{Butter each vat size melts per batch, and how long it takes}}. Tell us the butter you process a day and how many boiler batches you run, and we'll suggest the size.",
              "SS 304 suits unsalted white butter; SS 316 stands up better to salted table butter and strong cleaning chemicals. The vat stands on adjustable ball feet so its outlet lines up with the piping, is finished to international standards, and can have a laser-welded dimple jacket where faster heating is wanted.",
            ],
          },
        ]}
        specs={[
          ["Capacity", "100 to 5,000 L"],
          ["Material", "SS 304 or SS 316"],
          ["Heating", "Hot-water system"],
          ["Temperature control", "Steam control valves on the hot-water system"],
          ["Agitator", "For faster, even melting. {{Agitator motor and speed}}"],
          ["Jacket", "Laser-welded dimple jacket, optional"],
          ["Feet", "Adjustable ball feet"],
          ["Finish", "To international standards"],
          ["Butter per batch", "{{Butter each vat size melts per batch, and how long it takes}}"],
        ]}
        faq={[
          ["Why not melt butter in the ghee boiler itself?", "Small units do. A separate melting vat lets the boiler start each batch with liquid butter instead of spending its time melting, and lets you drain water off before boiling."],
          ["What is pre-stratification?", "Melted butter is held at about 80 °C without stirring for several hours until it settles into scum, fat and serum. The serum is drained from the bottom, taking about 74% of the butter's water with it, so the ghee boiler has much less to boil off."],
          ["How much steam does it save?", "About 13 kg of steam for every 100 kg of butter with 16% water, roughly half the steam a ghee boiler uses on that butter. Wetter white butter saves more."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[
          ["Butter and ghee plant", "downloads/Butter%20&%20Ghee%20Plant.pdf", "519 KB"],
          ["Ghee plant", "downloads/Ghee%20Plant.pdf", "252 KB"],
        ]}
        related={[
          ["Ghee vat kettle", "ghee-vat-kettle.html"],
          ["Butter churner", "butter-churner.html"],
          ["Ghee plant", "gheeprocessing.html"],
          ["Dimple jacket tanks", "dimpleJacket.html"],
        ]}
      />
    </Site>
  );
}
