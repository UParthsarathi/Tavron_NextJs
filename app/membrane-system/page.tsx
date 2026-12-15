import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "MEMBRANE SYSTEM 2026.docx" (SS 304/316, separation and concentration,
// skid-mounted, PLC and HMI, CIP, capacity to order, uses) and the whey filtration section of their
// whey and casein brochures (micro, nano, ultra and RO filtration), whose renders these are.
// Process facts: Tetra Pak Dairy Processing Handbook, "Membrane technology" (what each membrane
// does, cross-flow, diafiltration, fouling, module types, 10–20 °C or 50–55 °C) and "Milk and whey
// powdered ingredients" (removing water by membrane or evaporation takes about 10–12% of the energy
// of spray drying). The concentration example is worked out. Values not in Tavron's sources are typical industry values, filled in Dec 2026 for Tavron to confirm.

const dir = "assets/img/membrane/";

export default function Page() {
  return (
    <Site
      title="Membrane Filtration System Manufacturer (RO, NF, UF, MF) in Chennai, India | Tavron Engineers"
      description="Skid-mounted reverse osmosis, nanofiltration, ultrafiltration and microfiltration systems for milk, whey, juice and water. What each membrane separates, and how to choose one."
      ogType="product"
      path="membrane-system.html"
      image={`${dir}membrane-skid.jpg`}
      active="menu_membrane"
      wa="a quotation for a membrane system"
    >
      <Product
        name="Membrane system"
        title="Membrane filtration systems"
        category="Membrane filtration system"
        intro="Skid-mounted reverse osmosis, nanofiltration, ultrafiltration and microfiltration plants that separate and concentrate milk, whey, juice and water without heat. Hygienic SS 304 or SS 316 construction, PLC and HMI control and CIP."
        photo={[`${dir}membrane-skid.jpg`, 686, 434, "Skid-mounted membrane filtration plant with membrane housings, pumps and a balance tank"]}
        facts={[["Membranes", "RO, NF, UF, MF"], ["Material", "SS 304 or SS 316"], ["Build", "Skid-mounted, modular"], ["Control", "PLC with HMI"]]}
        range={{
          title: "Four membranes, four jobs",
          lead: "Each membrane is a filter with a different cut-off. What passes through is the permeate; what is held back is the retentate, or concentrate.",
          table: {
            head: ["Membrane", "Passes through", "Held back", "Used for"],
            rows: [
              ["Reverse osmosis (RO)", "Water", "Salts, sugars, proteins and fat", "Concentrating milk, whey and UF permeate; treating evaporator condensate"],
              ["Nanofiltration (NF)", "Water and part of the monovalent salts, such as sodium chloride", "Lactose, proteins, fat and most other minerals", "Partly demineralising milk, whey and UF permeate; recovering CIP chemicals"],
              ["Ultrafiltration (UF)", "Water, lactose and salts", "Proteins and fat", "Whey protein concentrate; standardising milk protein for cheese, Greek yoghurt and lactose-free milk"],
              ["Microfiltration (MF)", "Water, lactose, salts and proteins", "Bacteria, spores and fat", "Removing bacteria from skim milk, whey and brine; removing fat from whey for whey protein isolate"],
            ],
          },
          note: "From the Tetra Pak Dairy Processing Handbook, membrane technology chapter. The tighter the membrane, the higher the pressure it runs at: RO highest, MF lowest. We supply RO, NF, UF and MF plants from about 1,000 to 50,000 L/h of feed.",
        }}
        stories={[
          {
            title: "Cross-flow, not a sieve",
            img: [`${dir}membrane-housings.jpg`, 624, 535, "Stainless-steel membrane housings in parallel on a skid, with a pump and instruments"],
            text: [
              "A coffee filter is dead-end filtration: everything is pushed at the filter and the solids build up on it. Membrane plants work by cross-flow instead. The feed is pumped fast along the membrane surface, sweeping it clean, while the permeate passes through at right angles. Even so, a thin layer builds up over a run and the permeate flow falls, so the plant stops at intervals for cleaning in place.",
              "To take a product further than concentration alone can, water is added to the feed as it is filtered, washing more of the lactose and minerals through the membrane. This is diafiltration, and it is how ultrafiltration reaches higher protein contents in whey protein concentrates.",
            ],
          },
          {
            title: "Spiral, plate or ceramic",
            text: [
              "Most dairy membranes are spiral-wound: polymer sheets rolled around a permeate tube, with a spacer that keeps the feed channel open, used for RO, NF, UF and MF alike. Plate-and-frame modules suit very thick products such as cream cheese, and ceramic tubes are used especially for removing bacteria from milk, whey and whey protein concentrate (Tetra Pak Dairy Processing Handbook).",
              "Dairy membranes run cold, at 10–20 °C, or warm, at 50–55 °C; the range in between is avoided because bacteria grow fastest there. The pumps add heat as they circulate the product, so a cooler in the loop holds the temperature. The feed is strained first, because coarse particles can damage the membranes. We use spiral-wound modules for RO, NF and UF, and ceramic or spiral-wound modules for MF, with membranes from makers such as DuPont FilmTec, Koch and Alfa Laval.",
            ],
          },
          {
            title: "Taking water out before the evaporator",
            text: [
              "Reverse osmosis removes water without boiling it. Concentrating 10,000 litres by a factor of three takes out about 6,667 litres of permeate and leaves 3,333 litres with three times the solids: a 6% feed comes out at about 18%. That cuts the load on the evaporator or dryer that follows, or the cost of trucking whey from a cheese plant. Removing water by membrane or evaporator takes only about 10–12% of the energy that spray drying would need for the same water (Tetra Pak Dairy Processing Handbook).",
              "We build membrane plants for whey, with micro, nano, ultra and RO filtration, and for milk protein concentration, milk standardisation, cheese and paneer, fruit juice clarification and concentration, pharmaceuticals and industrial water. Each is a compact, modular skid with its pumps, instruments and PLC, designed for CIP. Our RO plants concentrate whey to about 20% solids and skim milk to about 25%.",
            ],
          },
        ]}
        specs={[
          ["Membranes", "Reverse osmosis, nanofiltration, ultrafiltration, microfiltration"],
          ["Material", "SS 304 or SS 316, hygienic design"],
          ["Build", "Compact, modular, skid-mounted"],
          ["Control", "PLC with HMI"],
          ["Cleaning", "CIP-compatible"],
          ["Capacity", "Designed to your process. From about 1,000 to 50,000 L/h of feed."],
          ["Modules", "Spiral-wound, or ceramic for MF; DuPont FilmTec, Koch or Alfa Laval membranes"],
          ["Uses", "Dairy and milk processing, milk and whey protein concentration, milk standardisation, cheese and paneer, fruit juice clarification and concentration, beverages, pharmaceutical and food processing, industrial water treatment"],
        ]}
        faq={[
          ["Which membrane do I need?", "It depends on what you want to keep. RO keeps everything but water, NF lets some salt through, UF lets lactose and salts through but keeps protein and fat, and MF keeps only bacteria, spores and fat. Tell us the product and what you want out of it."],
          ["What is the difference between UF and RO?", "Ultrafiltration separates: protein and fat stay, lactose and minerals pass. Reverse osmosis concentrates: almost everything stays and only water passes."],
          ["Why do membranes run at 10 °C or 50 °C?", "Because bacteria grow fastest in between. Running cold or warm keeps the product safe through a long run."],
          ["How often do the membranes need cleaning?", "Every run ends with cleaning in place, because a layer slowly builds up on the membrane and the permeate flow falls. A plant usually runs 8 to 20 hours between cleanings, and spiral membranes last about 1 to 2 years in dairy service."],
        ]}
        files={[
          ["Whey processing", "downloads/whey%20processing.pdf", "570 KB"],
          ["Casein and whey plant", "downloads/CASEIN-WHEY-PLANT.pdf", "602 KB"],
        ]}
        related={[
          ["Whey processing plant", "whey.html"],
          ["Evaporators", "evaporators.html"],
          ["Casein plant", "Casine.html"],
          ["CIP systems", "cipsystem.html"],
        ]}
      />
    </Site>
  );
}
