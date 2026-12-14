import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "GHEE VAT KETTLE 2026.docx" (SS 304, steam jacket, optional agitator,
// insulated, manual or automatic control, sizes to order, uses). The photo is the ghee boiler from
// the ghee plant page; whether the kettle is that boiler is asked below.
// Process facts: e-PG Pathshala, "Technology of ghee making" (ebooks.inflibnet.ac.in): 110–120 °C,
// end point, direct cream drawbacks, settling and filtering, packing at 40–42 °C. FSSAI 2.1.8
// (milk fat products, version of 07.05.2025): ghee at least 99.5% milk fat, at most 0.5% moisture.
// NIFTEM's ghee processing notes: 88–92% fat recovery by the creamery butter method. Steam is worked
// out: 82 kg fat × 2.1 kJ/kg °C, 16 kg water heated and boiled (2,257 kJ/kg), ÷ 2,133 kJ/kg from
// steam at 3 bar ≈ 25 kg per 100 kg butter. {{…}} marks what Tavron still has to give.

const dir = "assets/img/projects/ghee-processing/";

export default function Page() {
  return (
    <Site
      title="Ghee Vat Kettle Manufacturer in Chennai, India | Tavron Engineers"
      description="Steam-jacketed stainless-steel ghee kettles with optional agitator and manual or automatic control. What a batch of butter yields, the steam it needs and how to judge the end point."
      ogType="product"
      path="ghee-vat-kettle.html"
      image={`${dir}ghee_boiler.jpg`}
      active="menu_gheeVatKettle"
      wa="a quotation for a ghee vat kettle"
    >
      <Product
        name="Ghee vat kettle"
        category="Ghee kettle"
        intro="Steam-jacketed stainless-steel kettles that turn butter or cream into ghee: they boil off the water and brown the curd that gives ghee its flavour. An optional agitator and an insulated body keep the heat even and the batch on time."
        photo={[`${dir}ghee_boiler.jpg`, 448, 556, "Stainless-steel ghee boiler on legs with its agitator drive on top"]}
        facts={[["Material", "SS 304"], ["Heating", "Steam jacket"], ["Agitator", "Optional"], ["Control", "Manual or automatic"]]}
        range={{
          title: "What a batch of butter gives",
          lead: "Ghee is the fat in butter, less what stays behind in the residue, and most of the kettle's work is boiling off the water.",
          table: {
            head: ["Butter per batch", "Ghee", "Water boiled off", "Steam"],
            rows: [
              ["100 kg", "about 72–76 kg", "about 16 kg", "about 25 kg"],
              ["500 kg", "about 365–380 kg", "about 80 kg", "about 125 kg"],
              ["1,000 kg", "about 725–760 kg", "about 160 kg", "about 250 kg"],
              ["2,000 kg", "about 1,450–1,515 kg", "about 320 kg", "about 500 kg"],
            ],
          },
          note: "Worked out for melted butter with 82% fat and 16% water, 88–92% of the fat recovered as ghee (NIFTEM's figure for the creamery butter method) and steam at 3 bar. Heat lost from the kettle comes on top. {{Your kettle sizes, and is the ghee vat kettle the same as the 100–5,000 L ghee boiler in your brochure?}}",
        }}
        stories={[
          {
            title: "What happens in the kettle",
            text: [
              "Butter goes in melted, or cream if you make ghee by the direct cream method. As the steam jacket heats it, the water boils off under a thick froth; once the water is gone the temperature climbs, and the milk solids left behind, the curd, brown in the hot fat. That browning gives ghee its flavour, and it happens between 110 and 120 °C (e-PG Pathshala, Technology of ghee making).",
              "The operator stops when the froth has died down, the moisture bubbles have stopped and the curd particles are golden yellow to brown. Stopping early leaves water in the ghee, which FSSAI limits to 0.5%; going on too long darkens the ghee and burns the residue. The steam valve lets the operator ease the heating as the batch nears its end.",
            ],
          },
          {
            title: "Steam, agitator and insulation",
            text: [
              "About two-thirds of the steam in the table above goes into boiling off the water. Steam at 3 bar condenses at about 144 °C, well above the 120 °C the batch has to reach, so the jacket heats hard at the start and is throttled back at the end. Draining water from the butter before it reaches the kettle cuts this steam by about half; see the butter melting vat.",
              "The optional agitator keeps the curd from settling on the hot bottom and evens out the temperature, so the whole batch browns alike instead of burning in one spot. The insulated body keeps the heat in the kettle rather than the room, and with automatic control the steam follows the temperature set. {{What the automatic control does: steam valve on temperature, timer, records?}}",
            ],
          },
          {
            title: "After the kettle",
            text: [
              "Hot ghee is left to settle so the residue sinks, and the clear ghee is decanted. What is left is cleaned by filtering through cloth or under pressure, or in a centrifugal clarifier, and the ghee is cooled to 40–42 °C for packing (e-PG Pathshala).",
              "To be sold as ghee it has to meet FSSAI's standard for milk fat products (2.1.8): at least 99.5% milk fat and no more than 0.5% moisture. We build the settling tanks and clarifiers that follow the kettle as part of a complete ghee plant.",
            ],
          },
        ]}
        specs={[
          ["Material", "SS 304"],
          ["Heating", "Steam jacket"],
          ["Agitator", "Optional, for even heating and mixing. {{Agitator motor and speed}}"],
          ["Insulation", "Insulated body"],
          ["Control", "Manual or automatic"],
          ["Capacity", "Built to the size you need. {{Your kettle sizes, and is the ghee vat kettle the same as the 100–5,000 L ghee boiler in your brochure?}}"],
          ["Jacket pressure", "{{Jacket design pressure, bar}}"],
          ["Uses", "Ghee plants, dairies, butter melting and clarification, cream and butter processing units"],
        ]}
        faq={[
          ["How much ghee will I get from 100 kg of butter?", "About 72–76 kg from butter with 82% fat. The rest is the water boiled off and the residue, which holds some fat."],
          ["Can I make ghee straight from cream?", "Yes, by the direct cream method. But cream at 40% fat carries about seven times as much water for each kilogram of fat as butter does, so the batch takes longer, uses more steam and leaves more residue. Richer cream, at 60–75% fat, cuts that down."],
          ["What temperature finishes ghee?", "Usually 110–120 °C, judged by the froth dying down and the curd turning golden yellow to brown. Parts of South India take it higher, to 120–140 °C."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[
          ["Ghee plant", "downloads/Ghee%20Plant.pdf", "252 KB"],
          ["Butter and ghee plant", "downloads/Butter%20&%20Ghee%20Plant.pdf", "519 KB"],
        ]}
        related={[
          ["Butter melting vat", "butter-melting-vat.html"],
          ["Ghee plant", "gheeprocessing.html"],
          ["Butter and ghee plant", "ButterProcessing.html"],
          ["Butter churner", "butter-churner.html"],
        ]}
      />
    </Site>
  );
}
