import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

// From the company profile (turnkey projects, fruit line, products and client list), and Tavron's
// Beverage Equipment, Juice Pasteurizer, Fruit Pulp Evaporator and Aseptic Processing brochures.
// Capacities of the fruit line itself are still to come from Tavron.

export default function Page() {
  return (
    <Site
      title="Fruit Juice and Pulp Processing Plant Manufacturer | Tavron Engineers"
      description="Fruit juice, pulp and puree plants for tomato, mango, pineapple and other fruits: washers, inspection conveyors, pre-heaters, tubular pasteurisers, forced circulation evaporators, tanks and CIP, by Tavron Engineers, Chennai."
      path="fruitjuice.html"
      image="assets/img/projects/LiquidEggProcessing/TubularPasteuriser.jpg"
      active="menu_fruitjuice"
      wa="to discuss a fruit or juice plant"
    >
      <Plant
        crumb="Fruit & juice"
        title="Fruit and juice plants"
        intro="Juice, pulp and puree lines for tomato, mango, pineapple and other fruits: washing, inspection, heating, pasteurisation, concentration and storage, with CIP."
        photo={["assets/img/projects/LiquidEggProcessing/TubularPasteuriser.jpg", 600, 337, "Tubular pasteuriser on a skid"]}
        facts={[
          ["Fruits", "Tomato, mango, pineapple"],
          ["Pasteurisation", "Tubular, from 250 LPH"],
          ["Concentration", "Forced circulation evaporator"],
          ["Construction", "SS 304 / SS 316"],
        ]}
        equipment={[
          { name: "Fruit washers", text: "Primary and secondary washers." },
          { name: "Inspection conveyors", text: "Where the fruit is checked before processing." },
          { name: "Tube-in-tube pre-heaters", text: "Heat the fruit pulp." },
          { name: "Pumps", text: "Open-impeller, for pulps and viscous products. 500 to 1,00,000 LPH, head up to 60 m.", href: "pumps.html", img: photos.pumps },
          { name: "Juice pasteuriser", text: "Tubular, from 250 LPH, on a skid with automatic steam control, PID or PLC.", href: "tubularheat.html", img: ["assets/img/projects/LiquidEggProcessing/TubularPasteuriser.jpg", 600, 337, "Tubular pasteuriser on a skid"] },
          { name: "Plate heat exchanger", text: "For juices: SS 304 / SS 316 plates, glue-free NBR or EPDM gaskets, CIP cleanable.", href: "plateheat.html", img: photos.phe },
          { name: "Forced circulation evaporator", text: "Concentrates pulp and other viscous products.", href: "evaporationplant.html", img: ["assets/img/evp/forced-circulation-evaporator.jpg", 600, 676, "Rendering of a forced circulation evaporator on a multi-level structure"] },
          { name: "Storage tanks", text: "SS 304 / SS 316, PUF insulated, 2,000 to 10,000 L, with a spray ball for CIP.", href: "tanks.html", img: photos.tank },
          { name: "CIP unit", text: "Automatic or semi-automatic, single to multi-circuit, PLC with SCADA.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Products", "Juice, pulp and puree"],
          ["Fruits", "Tomato, mango, pineapple and others"],
          ["Juice pasteuriser", "Tubular, from 250 LPH, automatic steam control, PID or PLC"],
          ["Plate heat exchanger", "SS 304 / SS 316 plates, NBR or EPDM gaskets"],
          ["Pumps", "500 to 1,00,000 LPH, head up to 60 m, open impeller for pulp"],
          ["Tanks", "2,000 to 10,000 L, PUF insulated"],
          ["Concentration", "Forced circulation evaporator"],
          ["Long shelf life", <>{"Aseptic processing. "}<a href="downloads/ASEPTIC-PROCESSING.pdf" target="_blank" rel="noopener">Brochure</a></>],
          ["Powder", <>{"Spray dryer for fruit pulps, juices and pastes, 5 to 1,500 kg/hr. "}<a href="spraydryerplant.html">Spray dryer plants</a></>],
        ]}
        projects={[
          ["Sri Gangajala Beverages", "Juice plant"],
        ]}
        also={[
          ["Evaporation", "evaporationplant.html"],
          ["Spray drying", "spraydryerplant.html"],
          ["Flavoured milk", "FlavouredMilkProcessing.html"],
        ]}
        dairies={false}
        faq={[
          ["Which fruits do you process?", "Tomato, mango, pineapple and other fruits, for juice, pulp and puree."],
          ["How is the juice pasteurised?", "On a tubular pasteuriser from 250 LPH, on a skid with automatic steam control and PID or PLC control, or on a plate heat exchanger."],
          ["Can the pulp be concentrated?", "Yes, in a forced circulation evaporator, which suits viscous products like fruit pulp."],
          ["What do you need from me for a quote?", "The fruit and product, how much you want to process a day, and your site. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning a fruit or juice plant?",
          ask: "the fruit, your product, how much you process a day and your site",
          files: [
            ["Juice pasteuriser brochure", "downloads/JUICE-PASTEURIZER.pdf", "372 KB"],
            ["Fruit pulp evaporator", "downloads/Fruits%20pulp%20forced%20circulation%20evaporator.pdf", "204 KB"],
            ["Aseptic processing", "downloads/ASEPTIC-PROCESSING.pdf", "660 KB"],
          ],
        }}
        wa="to discuss a fruit or juice plant"
      />
    </Site>
  );
}
