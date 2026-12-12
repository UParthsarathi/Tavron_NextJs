import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

const dir = "assets/img/dimpleJacket/";

export default function Page() {
  return (
    <Site
      title={"Dimple Jacket Tank & Reactor Manufacturer in Chennai, India | Tavron Engineers"}
      description="SS 304 / SS 316 jacketed tanks and reactors with laser-welded dimple, limpet or conventional jackets, designed to ASME, plus laser-welded falling film chillers."
      ogType="product"
      path="dimpleJacket.html"
      image={`${dir}dimple-jacket.jpg`}
      active="menu_dimpleJacket"
      wa="a quotation for a dimple jacket tank"
    >
      <Product
        name="Dimple jacket tanks"
        category="Jacketed tank"
        intro="Stainless-steel tanks and reactors that heat or cool the product through a jacket: laser-welded dimple, conventional dimple, limpet or conventional. Also jacketed ducts and laser-welded falling film chillers."
        photo={[`${dir}dimple-jacket.jpg`, 500, 783, "Vertical tank with a laser-welded dimple jacket"]}
        facts={[["Material", "SS 304 or SS 316"], ["Jackets", "Dimple, limpet, conventional"], ["Design code", "ASME, or on request"], ["Chillers", "10 to 1,000 kW"]]}
        range={{
          title: "Tanks, ducts and chillers",
          label: "Product",
          items: [
            { tab: "Jacketed tanks", name: "Limpet and conventional jacket tanks", text: "Tanks and reactors with a limpet coil or a conventional jacket, for heating and cooling with liquids, gases or vapour.", img: [`${dir}limpet-jacket.jpg`, 433, 323, "Horizontal vessel with a limpet coil jacket"], data: [["Material", "SS 304 or SS 316"], ["Code", "ASME, or another on request"]] },
            { tab: "Jacketed ducts", name: "Jacketed ducts", text: "Ducts with a laser-welded dimple jacket for better pressure holding, and CIP retrofit nozzles for in-line cleaning.", img: [`${dir}Conventional-Jacket.jpg`, 426, 348, "Jacketed stainless-steel duct bend"], data: [["Material", "SS 304 or SS 316"], ["Control", "PLC control of steam, ice water and cooling tower water, optional"]] },
            { tab: "Falling film chiller", name: "Falling film chiller", text: "Water runs as a thin film over laser-welded refrigerant plates, with a distribution system that keeps the whole surface wetted.", img: [`${dir}Falling-film-chiller.jpg`, 500, 580, "Laser-welded falling film chiller"], data: [["Capacity", "10 to 1,000 kW"], ["Refrigerant", "Ammonia or Freon"], ["Plates", "SS 304 or SS 316"]], link: ["Falling film chiller brochure, PDF", "downloads/Falling%20Film%20Chiller.pdf"] },
          ],
        }}
        stories={[
          {
            title: "Heating and cooling through the tank wall",
            text: [
              "A jacket is a second skin around a tank. Steam, hot water, chilled water or refrigerant flows through it, and heat passes through the tank wall to or from the product. A dimple jacket is a thin sheet pressed with dimples and welded to the tank at each one, so the medium flows in a thin, turbulent layer.",
              "Laser welding gives a higher burst and test pressure than a conventional jacket. Limpet jackets use a half-pipe coil, conventional jackets an outer shell, and a clamp-on jacket can add heating or cooling to a vessel you already have.",
            ],
          },
          {
            title: "Choosing the jacket",
            text: [
              "Steam and high-pressure media need a jacket built for the pressure, which laser-welded dimple and limpet jackets handle best; chilled water and glycol work in any type. How fast the product must be heated or cooled decides the jacket area, and we calculate it with design software.",
              "Tanks are cleaned in place with a spray ball, and process and service valves can be automated under PLC control. Keep the jacket's drain and vent working so condensate or air does not collect and cut heat transfer.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
        ]}
        specs={[
          ["Material", "SS 304 or SS 316"],
          ["Jackets", "Laser-welded dimple, conventional dimple, limpet, conventional or clamp-on"],
          ["Media", "Heating and cooling with liquids, gases or vapour"],
          ["Design code", "ASME, or another code on request"],
          ["Thermal design", "Duties calculated with design software"],
          ["Cleaning", "CIP spray ball; CIP retrofit nozzles on ducts"],
          ["Automation", "Process and service valve automation; PLC optional"],
          ["Falling film chiller", "10 to 1,000 kW; laser-welded SS 304 or SS 316 plates; ammonia or Freon"],
        ]}
        faq={[
          ["What is the advantage of laser-welded dimple jackets?", "A higher burst pressure and test pressure than a conventional jacket."],
          ["Can you add a jacket to my existing tank?", "Yes, a clamp-on jacket can be provided."],
          ["What do you need from me for a quotation?", "The product and volume, the heating or cooling it needs, the medium and its pressure, and the design code."],
        ]}
        files={[
          ["Dimple jacket tank", "downloads/Dimple%20Jacket%20Tank.pdf", "778 KB"],
          ["Falling film chiller", "downloads/Falling%20Film%20Chiller.pdf", "431 KB"],
        ]}
        related={[
          ["Milk silos and storage tanks", "tanks.html"],
          ["Ribbon blenders", "blenders.html"],
          ["Refrigeration systems", "RefrigerationEquipments.html"],
        ]}
      />
    </Site>
  );
}
