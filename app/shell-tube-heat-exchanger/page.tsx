import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "WEB CONTENT 2026.docx", shell and tube heat exchanger (heavy-duty,
// SS 304/316 and other materials, built to the process, heating and cooling, continuous operation,
// easy inspection, hygienic options, uses); the calandria and preheater section of their milk
// powder plant brochure (tubes to ASTM A249, shell SS or carbon steel, single and multi-pass,
// straight-tube preheaters heated by calandria vapour), whose photos these are; the old tavron.net
// tubular page (evaporation, refrigeration, carbon steel); the company profile (shell and tube
// ammonia condensers and evaporators). Comparison with plate exchangers: Tetra Pak Dairy Processing
// Handbook, "Heat exchangers". The table is worked out: water at 4.18 kJ/kg °C; steam at 3 bar gives
// 2,133 kJ/kg; 1 TR = 3.517 kW. {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/shell-tube/";

export default function Page() {
  return (
    <Site
      title="Shell and Tube Heat Exchanger Manufacturer in Chennai, India | Tavron Engineers"
      description="Shell and tube heat exchangers in SS 304, SS 316 and carbon steel for heating, cooling, evaporating and refrigeration. Heat, steam and refrigeration per 1,000 L/h, and when to choose one over a plate exchanger."
      ogType="product"
      path="shell-tube-heat-exchanger.html"
      image={`${dir}tube-bundle.jpg`}
      active="menu_shellTube"
      wa="a quotation for a shell and tube heat exchanger"
    >
      <Product
        name="Shell and tube heat exchanger"
        category="Shell and tube heat exchanger"
        intro="Heavy-duty heat exchangers with a bundle of tubes inside a shell, for heating and cooling in continuous operation. Built to your process in SS 304, SS 316 or carbon steel, with hygienic versions for food and dairy."
        photo={[`${dir}tube-bundle.jpg`, 785, 511, "End of a long stainless-steel shell and tube exchanger, showing its tube sheet"]}
        facts={[["Material", "SS 304, SS 316, carbon steel"], ["Passes", "Single or multi-pass"], ["Duties", "Heating, cooling, condensing"], ["Design", "Built to your process"]]}
        range={{
          title: "Heat for every 10 °C",
          lead: "Sizing starts with the heat duty: how much heat crosses from one side to the other. For water it is 11.6 kW for each 1,000 litres an hour and each 10 °C. Multiply by your own temperature change.",
          table: {
            head: ["Flow", "Heat per 10 °C", "Steam to heat it by 10 °C", "Refrigeration to cool it by 10 °C"],
            rows: [
              ["1,000 L/h", "about 11.6 kW", "about 20 kg/h", "about 3.3 TR"],
              ["5,000 L/h", "about 58 kW", "about 98 kg/h", "about 16.5 TR"],
              ["10,000 L/h", "about 116 kW", "about 196 kg/h", "about 33 TR"],
              ["20,000 L/h", "about 232 kW", "about 392 kg/h", "about 66 TR"],
            ],
          },
          note: "Worked out for water (4.18 kJ/kg °C) and steam at 3 bar; milk takes about 4% less heat a litre. Heating 10,000 litres an hour from 30 to 80 °C is five times the row: about 580 kW and 980 kg of steam an hour. {{Range of duties or heat-transfer areas you build}}",
        }}
        stories={[
          {
            title: "How it works",
            img: [`${dir}multi-pass-tube-sheet.jpg`, 737, 483, "Tube sheet of a multi-pass exchanger, with a partition plate dividing the tubes into passes"],
            text: [
              "One fluid flows through the tubes and the other around them, inside the shell. The tube ends are fixed in thick tube sheets, and heads at each end lead the tube-side fluid in and out. In a single-pass exchanger it runs the length of the tubes once; in a multi-pass exchanger, partition plates in the heads turn it back through another group of tubes, so it flows faster and takes up more heat in the same length.",
              "Which fluid goes where is a design decision. Usually the fluid that fouls more, or runs at higher pressure, goes in the tubes, which are easier to clean and hold pressure better, while steam or refrigerant goes in the shell. We design single-pass and multi-pass exchangers to suit the duty, and the calandrias we build for the food industry are multi-pass.",
            ],
          },
          {
            title: "Shell and tube or plate?",
            text: [
              "A plate heat exchanger packs a lot of surface into a small frame and, in a pasteuriser, can recover up to 95% of the heat; for clean, thin liquids at moderate pressure it is hard to beat. But its narrow channels and contact points between plates trap fibres and particles, and every plate carries a gasket.",
              "Tubular exchangers have no contact points in the product channel. They handle particles, pulp and viscous products, are well suited to very high pressures and temperatures, and in UHT treatment can run longer between cleanings than a plate exchanger (Tetra Pak Dairy Processing Handbook). That makes shell and tube the usual choice for steam heaters, condensers, ammonia duties and evaporator calandrias, and for products that would block plates.",
            ],
          },
          {
            title: "Where we use it",
            img: [`${dir}preheater-head.jpg`, 830, 549, "Domed head of a shell and tube preheater with several flanged nozzles"],
            text: [
              "The calandrias in our falling film evaporators are shell and tube exchangers: tubes to ASTM A249, a shell of SS 304, SS 316 or carbon steel, finished to hygienic standards and designed so the product wets every tube evenly. Their straight-tube preheaters heat the incoming product with vapour from the calandria, reusing heat that would otherwise go to the condenser.",
              "In refrigeration we build shell and tube ammonia condensers and evaporators, where carbon steel takes the pressure at lower cost. The same exchangers serve as process heaters and coolers in food, pharmaceutical, chemical, cosmetics and oil plants. Send us both fluids, their flows and temperatures, and the pressure on each side, and we'll design the exchanger.",
            ],
          },
        ]}
        specs={[
          ["Construction", "Robust, heavy-duty, for continuous industrial operation"],
          ["Material", "SS 304, SS 316, carbon steel or other suitable materials"],
          ["Tubes", "ASTM A249. {{Tube standard: the brochure says 'A 319 or ASTM A249'; is the first one ASTM A269?}}"],
          ["Passes", "Single-pass or multi-pass"],
          ["Duties", "Heating and cooling; condensing and evaporating in refrigeration"],
          ["Finish", "Hygienic design for food and dairy, optional"],
          ["Maintenance", "Easy to inspect and maintain"],
          ["Design code", "{{Design codes you build to, such as ASME or TEMA, and the test pressure}}"],
          ["Uses", "Dairy and milk processing, food and beverage, pharmaceutical, chemical and process, cosmetics, oil and other industrial processing"],
        ]}
        faq={[
          ["Should I use a shell and tube or a plate heat exchanger?", "A plate exchanger for clean, thin liquids at moderate pressure, where compactness and heat recovery matter most. Shell and tube for high pressures and temperatures, steam and refrigerant duties, and products with particles or fibres that would block plates."],
          ["How much steam does it take to heat water?", "About 20 kg an hour of steam at 3 bar for each 1,000 litres an hour heated by 10 °C. Heating 10,000 litres an hour from 30 to 80 °C takes about 980 kg of steam an hour."],
          ["What is a multi-pass exchanger?", "One in which the tube-side fluid flows down one group of tubes and back through another, turned by partition plates in the heads. It flows faster, so it takes up heat better in the same length."],
          ["Can it be cleaned in place?", "Yes, the hygienic versions are designed for CIP. The tubes can also be inspected by removing the heads."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[
          ["Milk powder plant", "downloads/Milk%20Powder%20Plant.pdf", "786 KB"],
          ["Refrigeration", "downloads/Refrigeration.pdf", "891 KB"],
        ]}
        related={[
          ["Tubular heat exchangers", "tubularheat.html"],
          ["Plate heat exchangers", "plateheat.html"],
          ["Evaporators", "evaporators.html"],
          ["Refrigeration equipment", "RefrigerationEquipments.html"],
        ]}
      />
    </Site>
  );
}
