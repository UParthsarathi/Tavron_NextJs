import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

// From Tavron's Spray Dryer, Evaporator & Spray Dryer and Table Top Spray Dryer brochures, the
// spray dryer product page, and the company profile (page 6 and the client list, pages 20 to 22).

export default function Page() {
  return (
    <Site
      title="Spray Dryer Plant Manufacturer | 5 to 1,500 kg/hr | Tavron Engineers"
      description="Spray dryer plants from 5 to 1,500 kg/hr water evaporation: rotary, nozzle or two-fluid atomisation, cyclones, scrubbers, bag filters and fluid bed finishing, by Tavron Engineers, Chennai."
      path="spraydryerplant.html"
      image="assets/img/projects/MilkProcessing/milkpro5b.jpg"
      active="menu_spraydryer"
      wa="to discuss a spray dryer plant"
    >
      <Plant
        crumb="Spray drying"
        title="Spray dryer plants"
        intro="Liquid to powder, from 5 to 1,500 kg/hr water evaporation, for milk, whey, coffee, fruit and pharmaceutical powders. We design, build and commission the whole plant."
        photo={photos.spray}
        facts={[
          ["Water evaporation", "5 to 1,500 kg/hr"],
          ["Atomisation", "Rotary, nozzle or two-fluid"],
          ["Drying", "Up to three stages"],
          ["Control", "PLC and SCADA"],
        ]}
        equipment={[
          { name: "Feed tanks", text: "SS 304 / SS 316, PUF insulated, 2,000 to 10,000 L.", href: "tanks.html", img: photos.tank },
          { name: "Evaporator", text: "Concentrates the feed before drying. Falling film or forced circulation, single or multiple effect.", href: "evaporationplant.html", img: ["assets/img/evp/MULTIPLE-EFFECT-EVAPORATORS.jpg", 172, 252, "Stainless-steel evaporator effects"] },
          { name: "Air heater", text: "Steam, direct or indirect oil-fired, or thermic fluid." },
          { name: "Spray dryer", text: "Drying chamber with a rotary atomiser, nozzle or two-fluid system. SS 304 / SS 316.", href: "spray.html", img: ["assets/img/spray/spray-dryer.jpg", 214, 282, "Spray dryer chamber"] },
          { name: "Cyclones", text: "Single or multiple, separating the air from the powder. SS 304, SS 316 or carbon steel.", img: ["assets/img/spray/efficient-cyclone-system.jpg", 251, 184, "Stainless-steel cyclone and ducting"] },
          { name: "Wet scrubber and bag filters", text: "To meet local pollution standards." },
          { name: "Vibro fluid bed", text: "Second-stage drying, on a Conidur-type bed sheet and spring-mounted legs. A static fluid bed adds a third stage.", img: ["assets/img/spray/vibro-fluied-bed.jpg", 258, 184, "Vibro fluid bed below a spray dryer"] },
          { name: "Controls", text: "Fully automatic, PLC and SCADA.", href: "automation.html", img: ["assets/img/projects/spraydryerplant.jpg", 798, 478, "SCADA screen of a Tavron spray dryer plant"] },
          { name: "CIP unit", text: "Cleans the plant in place.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Water evaporation", "5 to 1,500 kg/hr"],
          ["Atomisation", "Rotary atomiser, nozzle or two-fluid"],
          ["Drying stages", "Spray dryer; vibro fluid bed second stage; static fluid bed third stage"],
          ["Hot air", "Steam, direct or indirect oil-fired, thermic fluid"],
          ["Closed loop dryer", "On request, for special applications"],
          ["Powder separation", "Cyclones, wet scrubber, bag filters"],
          ["Construction", "SS 304 / SS 316; cyclones also in carbon steel"],
          ["Control", "Fully automatic, PLC and SCADA"],
          ["Products", "Milk and whey powder, coffee and tea, fruit pulps, juices and pastes, gum arabic, chemicals, pharmaceuticals such as algae powder and penicillin"],
          ["Lab and table-top dryers", "2 to 25 kg/hr water evaporation, for R&D and education, PLC optional"],
        ]}
        projects={[
          ["KC Dairy Products", "Four-effect falling film evaporator and spray dryer"],
          ["People's Dairy Development Project", "Four-effect falling film evaporator and spray dryer"],
          ["A.R Dairy Food", "Falling film evaporator and spray dryer"],
          ["Shruthi Milk Products", "Spray dryer"],
          ["Jyothy Industries", "Spray dryer"],
          ["Creamline Dairy Products", "Dryer"],
          ["Dindigul Farm Product", "Evaporator and dryer for whey products"],
        ]}
        also={[
          ["Evaporation", "evaporationplant.html"],
          ["Milk powder", "milkpowder.html"],
          ["Whey", "whey.html"],
          ["Fruit and juice", "fruitjuice.html"],
        ]}
        faq={[
          ["What can a spray dryer dry?", "Milk and whey powder, coffee and tea, fruit pulps, juices and pastes, gum arabic, chemicals, and pharmaceutical products such as algae powder and penicillin."],
          ["How is the drying air heated?", "By steam, a direct or indirect oil-fired heater, or thermic fluid. A closed loop dryer is available for special applications."],
          ["Do you build small dryers for trials?", "Yes. A lab model and a table-top spray dryer, 2 to 25 kg/hr water evaporation, for R&D and education, with a PLC option."],
          ["What do you need from me for a quote?", "The product, how much water you need to evaporate an hour or how much powder you want, and your site. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning a spray dryer?",
          ask: "your product, the capacity you need and your site",
          files: [
            ["Spray dryer brochure", "downloads/Spray%20Dryer.pdf", "532 KB"],
            ["Coffee & tea extract dryer", "downloads/Cofee%20Tea%20Extract%20Evaporator%20and%20Spray%20Dryer.pdf", "672 KB"],
            ["Table-top spray dryer", "downloads/Table%20Top%20Spray%20Dryer.pdf", "676 KB"],
          ],
        }}
        wa="to discuss a spray dryer plant"
      />
    </Site>
  );
}
