import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "WEB CONTENT 2026.docx", milk reception system (tanker unloading,
// SS 304/316, transfer pumps, inline filter, flow meter, sampling, reception and storage tank,
// hygienic piping, CIP, optional PLC and HMI, uses). Photos: Tavron's road milk tanker, milk plant
// and horizontal tank brochures. Process facts: Tetra Pak Dairy Processing Handbook, "Collection
// and reception of milk": air eliminator before the flow meter, strainer, pump started on level,
// volume or weight, reception tests, cooling below 4 °C in a plate heat exchanger, tanker cleaning.
// Worked out: unloading time = volume ÷ flow; cooling 20,000 L/h × 1.03 kg/L × 3.9 kJ/kg °C ≈ 22 kW
// per degree. {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/milk-reception/";

export default function Page() {
  return (
    <Site
      title="Milk Reception System Manufacturer in Chennai, India | Tavron Engineers"
      description="Milk reception lines for unloading road tankers: hygienic pumps, inline filter, flow meter, sampling and CIP, with PLC and HMI. Unloading times, metering and cooling explained."
      ogType="product"
      path="milk-reception-system.html"
      image={`${dir}milk-tanker.jpg`}
      active="menu_milkReception"
      wa="a quotation for a milk reception system"
    >
      <Product
        name="Milk reception system"
        category="Milk reception system"
        intro="Stainless-steel lines that unload milk from road tankers, filter and measure it, and send it on to storage. Hygienic pumps, a flow meter, sampling points and CIP-ready piping, with PLC and HMI control if you want it."
        photo={[`${dir}milk-tanker.jpg`, 666, 375, "Insulated stainless-steel road milk tanker on a lorry"]}
        facts={[["Material", "SS 304 or SS 316"], ["Metering", "Flow meter"], ["Filtering", "Inline filter"], ["Cleaning", "CIP-compatible"]]}
        range={{
          title: "How long a tanker takes to unload",
          lead: "Unloading time is the tanker's volume divided by the pump rate. At your busiest hour it decides how many tankers wait at the gate.",
          table: {
            head: ["Tanker", "At 10,000 L/h", "At 20,000 L/h", "At 30,000 L/h"],
            rows: [
              ["5,000 L", "30 min", "15 min", "10 min"],
              ["10,000 L", "60 min", "30 min", "20 min"],
              ["15,000 L", "90 min", "45 min", "30 min"],
              ["20,000 L", "2 h", "60 min", "40 min"],
            ],
          },
          note: "Pumping time only: add the time to connect, sample and test before unloading, and to clean the tanker after. {{Reception line capacities you build, L/h}}",
        }}
        stories={[
          {
            title: "What the line does, in order",
            img: [`${dir}milk-pumps.jpg`, 479, 269, "Three stainless-steel centrifugal milk pumps"],
            text: [
              "Milk is sampled and tested before it is unloaded. The tanker outlet is then connected to the line: an air eliminator first, then the pump, an inline filter, the flow meter, and on to a cooler and the raw milk silo. The order matters. Air drawn in with the milk makes a volume meter read wrong, so the air is taken out before the milk is measured (Tetra Pak Dairy Processing Handbook).",
              "The pumps are hygienic stainless-steel centrifugal pumps, sized so that a full tanker empties in the time you have. In many dairies the pump starts only once milk has reached a set level in the air eliminator, so it never sucks air into the line. {{Is an air eliminator part of your standard line?}}",
            ],
          },
          {
            title: "Measure, test, then accept",
            text: [
              "What you pay the supplier rests on this measurement, so it has to be right. Milk is measured either by volume, with a flow meter, or by weight: the tanker on a weighbridge before and after unloading, or a reception tank standing on load cells. {{Do you offer load-cell weighing as well as the flow meter?}}",
              "The sample decides whether the load is accepted. Dairies test it for taste and smell, fat and protein, acidity and pH, alcohol stability, freezing point (for added water), hygiene and cell counts, and turn away milk that contains antibiotics or sediment. The sampling points on the line are where those samples are drawn.",
            ],
          },
          {
            title: "Cool it, store it, clean up",
            img: [`${dir}reception-tank.jpg`, 521, 479, "Horizontal insulated stainless-steel milk tank with agitators and ladder"],
            text: [
              "Milk warms a little on the road, so it is cooled to below 4 °C in a plate heat exchanger on its way to the silo (Tetra Pak Dairy Processing Handbook). Each degree of cooling at 20,000 litres an hour takes about 22 kW, roughly 6 tons of refrigeration, so plan the ice water for your peak flow, not the daily average. We can build the line with an integrated reception and storage tank.",
              "After each collection round the tanker is cleaned, either connected to a cleaning system in the reception bay or at a separate station, and the reception line is cleaned in place with the rest of the plant. Every pipe, valve and fitting on the line is hygienic and CIP-compatible, so cleaning doesn't mean taking it apart.",
            ],
          },
        ]}
        specs={[
          ["Material", "SS 304 or SS 316"],
          ["Unloading", "From road milk tankers"],
          ["Pumps", "Hygienic centrifugal milk transfer pumps"],
          ["Filtering", "Inline filter for physical impurities"],
          ["Metering", "Flow meter"],
          ["Sampling", "Provision for sampling and quality testing"],
          ["Tank", "Integrated reception and storage tank, optional"],
          ["Piping", "Hygienic piping, valves and fittings"],
          ["Cleaning", "CIP-compatible"],
          ["Control", "PLC with HMI panel, optional"],
          ["Capacity", "{{Reception line capacities you build, L/h}}"],
          ["Cooling", "{{Is a plate chiller part of the system?}}"],
          ["Uses", "Dairies, milk chilling and collection centres, milk powder and ice cream plants"],
        ]}
        faq={[
          ["Why does the line need an air eliminator?", "A flow meter measures volume, and air pulled in with the milk is counted as milk. Taking the air out first makes the reading, and the payment to the supplier, right."],
          ["Should I measure milk by volume or by weight?", "A flow meter in the line is simpler and measures as the milk is pumped. Weighing, on a weighbridge or a tank on load cells, isn't affected by air or temperature. Many dairies use the flow meter and check it against the weighbridge."],
          ["How fast can a tanker be unloaded?", "Divide the tanker by the pump rate: 10,000 litres at 20,000 litres an hour is 30 minutes of pumping, plus the time to connect, sample and clean."],
          ["Can the reception be automated?", "Yes. A PLC with an HMI panel is available. {{What the PLC does: pump on level, records per tanker, CIP?}}"],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[
          ["Road milk tanker", "downloads/Road%20Milk%20Tanker.pdf", "258 KB"],
          ["Milk plant", "downloads/Milk%20Plant.pdf", "1.8 MB"],
        ]}
        related={[
          ["SS centrifugal pumps", "pumps.html"],
          ["Plate heat exchangers", "plateheat.html"],
          ["Milk silos and storage tanks", "tanks.html"],
          ["CIP systems", "cipsystem.html"],
          ["Liquid milk processing plant", "milkprocessing.html"],
        ]}
      />
    </Site>
  );
}
