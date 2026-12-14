import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "POWDER HANDLING SYSTEM 2026.docx" (SS 304/316, pneumatic and mechanical
// conveying, dust-free handling, hoppers and bins, screw conveyors and rotary valves, bag dumping and
// feeding, load-cell weighing and dosing, PLC and HMI, uses) and the cyclone section of their spray
// dryer brochure (single or multi-cyclone in SS 304/316 or carbon steel; wet scrubbers and bag
// filters to meet pollution limits), whose photo this is. Tavron has no photo of a powder line yet.
// Process facts: Tetra Pak Dairy Processing Handbook, "Milk and whey powdered ingredients":
// agglomerated powder conveyed gently, often by dense phase; sieving out lumps; combustible powder
// and the precautions; bag filters to under 10 mg/Nm³; tapped bulk densities (table 19.5). The
// table is worked out from those densities. {{…}} marks what Tavron still has to give.

export default function Page() {
  return (
    <Site
      title="Powder Handling and Conveying System Manufacturer in Chennai, India | Tavron Engineers"
      description="Powder handling systems in SS 304 and SS 316: pneumatic and screw conveying, rotary valves, bag dumping, hoppers, bins and load-cell dosing, dust-free. Hopper space per tonne of milk powder."
      ogType="product"
      path="powder-handling.html"
      image="assets/img/powder/cyclone.jpg"
      active="menu_powderHandling"
      wa="a quotation for a powder handling system"
    >
      <Product
        name="Powder handling"
        title="Powder handling systems"
        category="Powder handling system"
        intro="Systems that move, store, weigh and feed powders without dust: pneumatic and screw conveying, rotary valves, bag dumping stations, hoppers and storage bins, with load-cell dosing and PLC control. Laid out to suit your plant, in SS 304 or SS 316."
        photo="{{Photo of a powder handling system you built: a bag dump station, screw conveyor or conveying line}}"
        facts={[["Material", "SS 304 or SS 316"], ["Conveying", "Pneumatic or mechanical"], ["Dosing", "Load-cell weighing"], ["Control", "PLC with HMI"]]}
        range={{
          title: "Space a tonne of powder takes",
          lead: "Hoppers, bins and silos are sized by volume, and powders are light. This is the room one tonne, and one 25 kg bag, takes up.",
          table: {
            head: ["Powder", "Bulk density, tapped", "One tonne", "One 25 kg bag"],
            rows: [
              ["Skim milk powder", "0.65–0.75 g/ml", "about 1.3–1.5 m³", "about 33–38 L"],
              ["Buttermilk powder", "0.65–0.75 g/ml", "about 1.3–1.5 m³", "about 33–38 L"],
              ["Whole milk powder", "0.50–0.60 g/ml", "about 1.7–2.0 m³", "about 42–50 L"],
              ["Fat-filled milk powder", "0.50–0.60 g/ml", "about 1.7–2.0 m³", "about 42–50 L"],
            ],
          },
          note: "Tapped densities from the Tetra Pak Dairy Processing Handbook. Powder poured into a hopper is looser than tapped powder and takes more room, so leave a margin. {{Hopper and bin sizes you build}}",
        }}
        stories={[
          {
            title: "By air or by screw",
            text: [
              "Pneumatic conveying carries powder through closed pipes on a stream of air, so it can travel across a plant and up to silos and machines with no dust escaping. Dilute-phase systems blow a little powder fast in a lot of air; dense-phase systems push it slowly in plugs with much less air, which is gentler. Agglomerated, instant powders break up in a fast line, so they are moved gently, often by dense phase (Tetra Pak Dairy Processing Handbook).",
              "Screw conveyors move powder over shorter distances and meter it as they go, which makes them the usual choice for feeding a mixer or a packing machine at a set rate. Rotary valves feed powder into a conveying line, or let it out of a hopper or cyclone, while keeping the air seal. {{Conveying capacities and distances you build for}}",
            ],
          },
          {
            title: "From bag to process, without dust",
            img: ["assets/img/powder/cyclone.jpg", 443, 327, "Stainless-steel cyclone with its inlet duct, which separates powder from conveying air"],
            text: [
              "Powder usually arrives in 25 kg bags or 1,000 kg big bags. A bag dumping station lets an operator empty bags into a hopper with the dust drawn away, and a sifter screens out lumps and foreign matter before the powder goes on. Hoppers and bins are made to suit the plant and its powders, and load cells weigh each dose into the process.",
              "Where powder and air part, at the end of a conveying line or after a dryer, cyclones separate the powder from the air. We build single and multi-cyclones in SS 304, SS 316 or carbon steel, with bag filters or wet scrubbers to meet local pollution limits; a good bag filter brings the powder in the exhaust below 10 mg per cubic metre.",
            ],
          },
          {
            title: "Powder can burn",
            text: [
              "Milk powder, sugar, starch, flour and most other food powders are combustible, and a cloud of fine powder in air can catch fire or explode. The Tetra Pak handbook lists the precautions in dryers and powder plants: pressure relief panels or rupture discs and explosion vents, fire-extinguishing nozzles, and carbon monoxide detectors to catch smouldering powder early.",
              "Good handling design starts by keeping the dust inside closed equipment, and with earthed equipment and controlled ignition sources. {{Explosion protection you provide: vents, rupture discs, suppression, earthing?}}",
            ],
          },
        ]}
        specs={[
          ["Material", "SS 304 or SS 316; cyclones also in carbon steel"],
          ["Conveying", "Pneumatic and mechanical"],
          ["Equipment", "Screw conveyors and rotary valves"],
          ["Feeding", "Bag dumping and powder feeding"],
          ["Storage", "Hoppers and storage bins made to suit"],
          ["Weighing", "Load-cell weighing and dosing, optional"],
          ["Dust control", "Dust-free handling; cyclones, bag filters and wet scrubbers"],
          ["Control", "PLC with HMI"],
          ["Layout", "Designed to your plant"],
          ["Capacity", "{{Conveying capacities and distances you build for}}"],
          ["Uses", "Dairy and milk powder plants, food and beverage, pharmaceuticals, chemicals, instant tea and coffee, nutraceuticals, starch, sugar and flour, spices and seasonings"],
        ]}
        faq={[
          ["Pneumatic or screw conveyor?", "Pneumatic conveying for longer distances, heights and routes through a plant, fully enclosed. A screw conveyor for short runs and for feeding at a set rate."],
          ["Why do instant powders need gentle conveying?", "Instant powders are agglomerates, small particles stuck together so they dissolve easily. A fast conveying line breaks them back into fines, so they are moved slowly, usually by dense-phase conveying."],
          ["How big a hopper do I need for a tonne of milk powder?", "About 1.3–1.5 cubic metres for skim milk powder and 1.7–2.0 for whole milk powder, tapped, with a margin for loose powder."],
          ["Is milk powder dust explosive?", "It is combustible, and a dust cloud can explode. Plants handling it use explosion vents or rupture discs, fire detection and extinguishing, and keep dust inside closed equipment."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[["Spray dryer", "downloads/Spray%20Dryer.pdf", "530 KB"]]}
        related={[
          ["Spray dryers", "spray.html"],
          ["Vibro fluid bed dryer", "vibro-fluid-bed-dryer.html"],
          ["Ribbon blenders", "blenders.html"],
          ["Milk powder plant", "milkpowder.html"],
        ]}
      />
    </Site>
  );
}
