import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

// From Tavron's Evaporator, Forced Circulation Evaporator and Evaporator & Spray Dryer brochures,
// the evaporator product page, and the company profile (page 6 and the client list, pages 20 to 22).

export default function Page() {
  return (
    <Site
      title="Evaporation Plant Manufacturer | Falling Film, Forced Circulation | Tavron Engineers"
      description="Falling film, rising film and forced circulation evaporation plants, single or multiple effect, with TVR or MVR, for milk, whey, fruit pulp, coffee and tea extract and RO reject, by Tavron Engineers, Chennai."
      path="evaporationplant.html"
      image="assets/img/evp/Advantages-of-Evaporation.jpg"
      active="menu_evaporation"
      wa="to discuss an evaporation plant"
    >
      <Plant
        crumb="Evaporation"
        title="Evaporation plants"
        intro="Falling film, rising film and forced circulation evaporators, single or multiple effect, for milk, whey, fruit pulp, coffee and tea extract, chemicals and RO reject. We design, build and commission the whole plant."
        photo={["assets/img/evp/Advantages-of-Evaporation.jpg", 600, 338, "Rendering of an evaporator plant on a steel structure"]}
        facts={[
          ["Types", "Falling film, rising film, forced circulation"],
          ["Effects", "Single or multiple"],
          ["Steam saving", "TVR, MVR optional"],
          ["Construction", "SS 304 / SS 316 / carbon steel"],
        ]}
        equipment={[
          { name: "Feed tanks", text: "SS 304 / SS 316, PUF insulated, 2,000 to 10,000 L.", href: "tanks.html", img: photos.tank },
          { name: "Pre-heaters", text: "Straight tubes, heated by the calandria's vapour.", img: ["assets/img/evp/evaporator-accessories.jpg", 239, 162, "Straight-tube pre-heater"] },
          { name: "Calandria", text: "Tubes to A 319 or ASTM A 249; shell in SS 304, SS 316 or carbon steel. Single or multi-pass, multi-pass for food.", img: ["assets/img/evp/calendria.jpg", 249, 172, "Calandria tube sheet"] },
          { name: "Evaporator effects", text: "Falling film, rising film or forced circulation, or falling film and forced circulation combined.", href: "evaporators.html", img: ["assets/img/evp/MULTIPLE-EFFECT-EVAPORATORS.jpg", 172, 252, "Stainless-steel evaporator effects"] },
          { name: "Vapour separator", text: "Designed to avoid carry-over." },
          { name: "Thermal vapour recompressor", text: "Single or multi-nozzle, to keep steam use down. MVR as an option.", img: ["assets/img/evp/thermal-vapour-compressor.jpg", 250, 166, "Diagram of a thermal vapour recompressor nozzle"] },
          { name: "Instruments and controls", text: "Field-mounted proportional control valves hold temperature and pressure, on SCADA.", href: "automation.html", img: ["assets/img/evp/Evaporator-Plant.jpg", 700, 394, "SCADA screen of a Tavron evaporator plant"] },
          { name: "Pumps", text: "SS centrifugal pumps, suitable for work under vacuum.", href: "pumps.html", img: photos.pumps },
          { name: "CIP unit", text: "Cleans the plant in place.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Types", "Falling film, rising film, forced circulation, or falling film and forced circulation combined"],
          ["Effects", "Single or multiple"],
          ["Steam saving", "Multiple effect; TVR, single or multi-nozzle; MVR optional"],
          ["Calandria tubes", "A 319 or ASTM A 249"],
          ["Shell", "SS 304, SS 316 or carbon steel"],
          ["Calandria passes", "Single or multi-pass; multi-pass for food, to avoid contamination"],
          ["Control", "SCADA, with field-mounted proportional control valves"],
          ["Structure-mounted", "For industrial duty, such as concentrating RO reject"],
          ["Products", "Milk, whey, fruit pulp, coffee and tea extract, chemicals, RO reject"],
        ]}
        projects={[
          ["Sri Mahalakshmi Dairy, Coimbatore", "Four-effect falling film evaporator, 6,000 LPH"],
          ["KC Dairy Products", "Four-effect falling film evaporator and spray dryer"],
          ["People's Dairy Development Project", "Four-effect falling film evaporator and spray dryer"],
          ["Saravana Foods", "Double-effect evaporator, 1,500 LPH"],
          ["Winner Dairy", "Double-effect evaporator, 1,500 LPH"],
          ["A.R Dairy Food", "Falling film evaporator and spray dryer"],
          ["Numax Foods", "Falling film evaporator"],
          ["Windsor Satyam, Chennai", "16 falling film and forced circulation evaporators, concentrating RO reject in an effluent treatment plant"],
        ]}
        also={[
          ["Spray drying", "spraydryerplant.html"],
          ["Milk powder", "milkpowder.html"],
          ["Whey", "whey.html"],
          ["Fruit and juice", "fruitjuice.html"],
        ]}
        faq={[
          ["Which evaporator suits my product?", "Falling film suits liquids like milk. Forced circulation suits viscous and scaling products, such as fruit pulp. We also build rising film evaporators, and falling film and forced circulation combined."],
          ["How do you keep steam use down?", "With multiple effects, each heated by the vapour of the one before, and a thermal vapour recompressor (TVR), single or multi-nozzle. MVR is an option. The pre-heaters use calandria vapour to heat the incoming product."],
          ["Can an evaporator treat effluent?", "Yes. We built 16 falling film and forced circulation evaporators for Windsor Satyam, Chennai, to concentrate the RO reject in its effluent treatment plant."],
          ["What do you need from me for a quote?", "The product, how much you feed an hour and how concentrated you want it, and your site. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning an evaporator?",
          ask: "your product, the feed an hour, the concentration you need and your site",
          files: [
            ["Evaporator brochure", "downloads/Evaporator.pdf", "544 KB"],
            ["Forced circulation evaporator", "downloads/Evaporator%20Force%20Circulation.pdf", "164 KB"],
            ["Fruit pulp evaporator", "downloads/Fruits%20pulp%20forced%20circulation%20evaporator.pdf", "204 KB"],
          ],
        }}
        wa="to discuss an evaporation plant"
      />
    </Site>
  );
}
