import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "VIBRO FLUID BED DRYER 2026.docx" (SS 304/316, continuous drying, hot
// air and mechanical vibration, adjustable vibration and airflow, controlled inlet and outlet air,
// PLC and HMI, uses) and the vibro fluid bed section of their spray dryer brochure (Conidur-type
// perforated bed sheet, spring-loaded SS or MS legs, easy removal for inspection; second-stage and
// three-stage drying), whose photo this is. Process facts: Tetra Pak Dairy Processing Handbook, "Milk
// and whey powdered ingredients": vibrating beds for products hard to fluidise because of a wide
// particle spread; multi-stage drying lets the chamber run at much lower outlet temperatures than
// single-stage (70–90 °C); instantising and lecithination in fluid beds. The table is a mass
// balance on a wet basis. Values not in Tavron's sources are typical industry values, filled in Dec 2026 for Tavron to confirm.

const dir = "assets/img/fluid-bed/";

export default function Page() {
  return (
    <Site
      title="Vibro Fluid Bed Dryer Manufacturer in Chennai, India | Tavron Engineers"
      description="Continuous vibro fluid bed dryers and coolers in SS 304 and SS 316 for milk powder, sugar, salt, starch and granules, with adjustable vibration and airflow. Water removed per hour, worked out."
      ogType="product"
      path="vibro-fluid-bed-dryer.html"
      image={`${dir}vibro-fluid-bed.jpg`}
      active="menu_vibroFluidBed"
      wa="a quotation for a vibro fluid bed dryer"
    >
      <Product
        name="Vibro fluid bed dryer"
        category="Vibro fluid bed dryer"
        intro="Continuous dryers that move powders and granules along a vibrating perforated bed while hot air blows up through it, drying and cooling them evenly. Used as the second drying stage after a spray dryer, and on its own for sugar, salt, starch and granules."
        photo={[`${dir}vibro-fluid-bed.jpg`, 991, 735, "Vibro fluid bed under a spray dryer, with its air ducts and spring-mounted frame"]}
        facts={[["Material", "SS 304 or SS 316"], ["Bed", "Conidur-type perforated sheet"], ["Mounting", "Spring-loaded legs"], ["Operation", "Continuous"]]}
        range={{
          title: "Water taken out every hour",
          lead: "A vibro fluid bed usually takes out the last few percent of moisture. This is the water it evaporates each hour for the product to leave at 3% moisture.",
          table: {
            head: ["Dry product out", "Entering at 5%", "Entering at 8%", "Entering at 12%"],
            rows: [
              ["250 kg/h", "about 5 kg/h", "about 14 kg/h", "about 26 kg/h"],
              ["500 kg/h", "about 11 kg/h", "about 27 kg/h", "about 51 kg/h"],
              ["1,000 kg/h", "about 21 kg/h", "about 54 kg/h", "about 102 kg/h"],
              ["2,000 kg/h", "about 42 kg/h", "about 109 kg/h", "about 205 kg/h"],
            ],
          },
          note: "Moisture as a share of the wet weight. Each kilogram of water takes about 2,400 kJ, or 0.67 kWh, to evaporate, before the heat that goes out with the air. We build beds for about 100 to 3,000 kg/h of dry product.",
        }}
        stories={[
          {
            title: "Air and vibration together",
            text: [
              "The bed is a Conidur-type perforated sheet, its holes formed to direct the air along the bed as well as up through it, mounted on spring-loaded legs and shaken by the vibration drive. Hot air lifts and loosens the product while the vibration carries it steadily from the inlet to the outlet, so every particle spends about the same time in the air.",
              "That is what makes it work for products a plain fluid bed handles badly: those with a wide spread of particle sizes, which don't fluidise evenly on air alone (Tetra Pak Dairy Processing Handbook). Vibration intensity and airflow are both adjustable, and the inlet and outlet air temperatures are controlled. The bed is shaken by two unbalanced-mass vibrator motors, of 0.5 to 3 kW each by bed size.",
            ],
          },
          {
            title: "After a spray dryer",
            text: [
              "In a single-stage spray dryer all the drying happens in the chamber, so the air has to leave hot, at 70–90 °C. Moving the last of the drying to a fluid bed lets the chamber run at a considerably lower outlet temperature (Tetra Pak), which is gentler on the powder; the bed then takes out the remaining moisture and, in its last section, cools the powder for packing.",
              "Our spray dryers come with a vibro fluid bed for second-stage drying, and with a stationary fluid bed and a vibro fluid bed for three-stage drying. A fluid bed is also where powders are instantised, re-wetted so the particles stick together into agglomerates that dissolve easily, and where lecithin is sprayed onto whole milk powder.",
            ],
          },
          {
            title: "Build and cleaning",
            text: [
              "The bed and casing are SS 304 or SS 316 on spring-loaded legs of stainless or mild steel. The bed is easy to remove for inspection, and the dryer is built for easy cleaning and maintenance. Beds usually have two or three zones: one or two that dry with hot air, then one that cools with cool, dry air, each fed from its own air chamber under the bed.",
              "Beyond dairy powders, we build vibro fluid beds for sugar and salt, starch and cereals, pharmaceutical granules, chemicals, and nutraceutical and herbal powders. Tell us the product, the output, and its moisture going in and coming out, and we'll size the bed and its air system, with PLC and HMI automation if you want it.",
            ],
          },
        ]}
        specs={[
          ["Material", "SS 304 or SS 316, hygienic construction"],
          ["Bed", "Conidur-type perforated bed sheet"],
          ["Mounting", "Spring-loaded SS or MS legs"],
          ["Drying", "Hot-air circulation with mechanical vibration; continuous"],
          ["Adjustment", "Vibration intensity and airflow"],
          ["Air temperature", "Controlled inlet and outlet air temperatures"],
          ["Automation", "PLC and HMI options"],
          ["Inspection", "Bed easy to remove for inspection"],
          ["Capacity", "Designed to your output. About 100 to 3,000 kg/h."],
          ["Uses", "Dairy powders, food and beverage, pharmaceutical powders and granules, chemicals, sugar and salt, starch and cereals, nutraceutical and herbal powders"],
        ]}
        faq={[
          ["What is the difference between a fluid bed and a vibro fluid bed?", "A plain fluid bed moves the product on air alone. A vibro fluid bed adds vibration, which carries the product along evenly and copes with a wide spread of particle sizes."],
          ["Why add a fluid bed to a spray dryer?", "So the chamber can run at a lower outlet temperature, which is gentler on the powder, while the bed takes out the last moisture and cools the powder for packing."],
          ["How much water does it remove?", "For 1,000 kg an hour of powder leaving at 3% moisture, about 21 kg of water an hour if it enters at 5%, and about 54 kg if it enters at 8%."],
          ["Can it cool as well as dry?", "Yes. The last section of the bed is usually fed with cool air, so the product leaves ready for packing or storage."],
        ]}
        files={[["Spray dryer", "downloads/Spray%20Dryer.pdf", "530 KB"]]}
        related={[
          ["Spray dryers", "spray.html"],
          ["Fluid bed dryer", "fluid-bed-dryer.html"],
          ["Powder handling", "powder-handling.html"],
          ["Milk powder plant", "milkpowder.html"],
        ]}
      />
    </Site>
  );
}
