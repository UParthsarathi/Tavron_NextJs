import { photos, Plant } from "@/components/Plant";
import { Site } from "@/components/Site";

const dir = "assets/img/projects/milk-powder-processing/";

export default function Page() {
  return (
    <Site
      title={"Milk Powder Plant Manufacturer | Evaporator & Spray Dryer | Tavron Engineers"}
      description="Milk powder plants with multiple effect evaporators, TVR or MVR, spray dryers to 1,500 kg/hr water evaporation, cyclones and vibro fluid beds."
      path="milkpowder.html"
      image="assets/img/projects/milk-powder-processing/milkpowderpro2b.jpg"
      active="menu_milkpowder"
      wa="to discuss a milk powder plant"
    >
      <Plant
        crumb="Milk powder"
        title="Milk powder plants"
        intro="From milk to powder: storage, multiple effect evaporation, spray drying from 5 to 1,500 kg/hr water evaporation, powder separation and fluid bed finishing, with instrument control throughout, built and commissioned as one plant."
        facts={[
          ["Evaporation", "Multiple effect, TVR or MVR"],
          ["Drying", "5 to 1,500 kg/hr"],
          ["Powder separation", "Cyclones, scrubber, bag filters"],
          ["Construction", "SS 304 / SS 316"],
          ["Control", "SCADA, with field-mounted control valves holding temperature and pressure"],
        ]}
        photo={photos.spray}
        equipment={[
          { name: "Milk storage tanks", text: "Insulated.", href: "tanks.html" },
          { name: "Multiple effect evaporator", text: "Falling film, rising film or forced circulation, or a combination.", href: "evaporators.html", img: [`${dir}triple-effect-evaporator.jpg`, 207, 282, "Triple effect evaporator with its columns and piping"] },
          { name: "Calandria", text: "Single or multi-pass; multi-pass for food, to avoid contamination.", img: [`${dir}multi-pass-calindria.jpg`, 253, 152, "Multi-pass calandria tube sheet"] },
          { name: "Thermal vapour recompressor", text: "Single or multiple nozzles, to keep steam use down. MVR as an option.", img: [`${dir}thermal-vapour-re-compressor.jpg`, 250, 166, "Thermal vapour recompressor"] },
          { name: "Spray dryer", text: "5 to 1,500 kg/hr water evaporation; rotary atomiser, nozzle or two-fluid.", href: "spray.html", img: [`${dir}spray-dryer.jpg`, 214, 282, "Spray dryer drying chamber"] },
          { name: "Powder separation", text: "Cyclones, wet scrubber and bag filters.", img: [`${dir}efficient-cyclone-system.jpg`, 251, 184, "Stainless-steel cyclone and ducting"] },
          { name: "Vibro fluid bed", text: "Finishes the powder.", img: [`${dir}vibro-fluid-bed.jpg`, 258, 184, "Vibro fluid bed below a spray dryer"] },
          { name: "CIP unit", text: "Cleans the plant in place.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Evaporation", "Multiple effect; falling film, rising film or forced circulation; TVR or MVR"],
          ["Drying", "5 to 1,500 kg/hr water evaporation"],
          ["Atomisation", "Rotary atomiser, nozzle or two-fluid"],
          ["Powder separation", "Cyclones, wet scrubber, bag filters"],
          ["Calandria tubes", "A 319 or ASTM A 249"],
          ["Evaporator shell", "SS 304, SS 316 or carbon steel"],
          ["Control", "SCADA, with field-mounted control valves holding temperature and pressure"],
          ["Lab model spray dryer", "2 to 25 kg/hr water evaporation, PLC optional, for R&D and education"],
        ]}
        also={[
          ["Liquid milk", "milkprocessing.html"],
          ["Whey", "whey.html"],
          ["Casein", "Casine.html"],
        ]}
        faq={[
          ["What spray dryer capacities do you build?", "From 5 to 1,500 kg/hr water evaporation, with a rotary atomiser, nozzles or two-fluid atomisation."],
          ["Which evaporator does a milk powder plant need?", "A multiple effect evaporator: falling film, rising film, forced circulation, or a combination, with TVR or MVR to keep steam consumption down."],
          ["How is the powder separated from the air?", "Single or multiple cyclones, with a wet scrubber and bag filters as options."],
          ["How is the powder finished?", "Second-stage drying on a vibro fluid bed, or three-stage drying with a stationary fluid bed and a vibro fluid bed."],
          ["How is the dryer heated?", "With hot air from steam, direct or indirect oil firing, or thermic fluid."],
          ["Do you build lab spray dryers?", "Yes: 2 to 25 kg/hr water evaporation, for R&D and education, with a PLC option."],
          ["What do you need from me for a quote?", "How much milk a day, in litres; the powder you want to make; and the site, with its building, space and utilities. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning a milk powder plant?",
          ask: "how much milk you handle a day, the powder you want to make, and your site",
          files: [
            ["Milk powder plant brochure", "downloads/Milk%20Powder%20Plant.pdf", "787 KB"],
            ["Evaporator & spray dryer", "downloads/EvaporatorSprayDryer.pdf", "11.1 MB"],
            ["Whey processing plants", "whey.html"],
          ],
        }}
        wa="to discuss a milk powder plant"
      />
    </Site>
  );
}
