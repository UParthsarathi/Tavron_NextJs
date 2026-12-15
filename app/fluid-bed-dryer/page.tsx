import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "FLUID BED DRYER 2026.docx" (SS 304/316, controlled hot-air
// distribution, adjustable air temperature and flow, easy loading and unloading, temperature and
// process control, PLC and HMI, easy cleaning, capacity to order, uses) and their spray dryer
// brochure (three-stage drying with a stationary fluid bed and a vibro fluid bed). Tavron has no
// photo of one yet. Process facts: Tetra Pak Dairy Processing Handbook, "Milk and whey powdered
// ingredients" (fluidising velocity 0.2–1.2 m/s; static beds need higher velocities; vibrating beds
// for wide particle sizes). The table is worked out on a wet basis, with water's latent heat of
// about 2,380 kJ/kg at 50 °C. Values not in Tavron's sources are typical industry values, filled in Dec 2026 for Tavron to confirm.

export default function Page() {
  return (
    <Site
      title="Fluid Bed Dryer (FBD) Manufacturer in Chennai, India | Tavron Engineers"
      description="Stainless-steel fluid bed dryers for pharmaceutical granules, food, dairy, herbal and chemical powders, with adjustable air temperature and flow and PLC control. How much water a batch gives up."
      ogType="product"
      path="fluid-bed-dryer.html"
      image="assets/img/hero/hero-vessels.jpg"
      active="menu_fluidBed"
      wa="a quotation for a fluid bed dryer"
    >
      <Product
        name="Fluid bed dryer"
        category="Fluid bed dryer"
        intro="Stainless-steel dryers that float granules and powders on a stream of hot air, so every particle dries evenly and fast. Air temperature and flow are adjustable, loading and unloading are quick, and PLC and HMI control is available."
        photo={["assets/img/fluid-bed/vibro-fluid-bed.jpg", 991, 735, "Vibro fluid bed dryer under a spray dryer, the continuous kind of fluid bed dryer"]}
        facts={[["Material", "SS 304 or SS 316"], ["Drying", "Controlled hot air"], ["Control", "PLC and HMI option"], ["Capacity", "Built to order"]]}
        range={{
          title: "Water to take out of 100 kg",
          lead: "The wetter the material, the more water the dryer has to evaporate before the product is dry. This is the water in 100 kg of wet material dried to 2% moisture, and the least heat it takes.",
          table: {
            head: ["Starting moisture", "Water removed", "Dry product", "Heat to evaporate it"],
            rows: [
              ["10%", "about 8 kg", "about 92 kg", "about 5.4 kWh"],
              ["20%", "about 18 kg", "about 82 kg", "about 12 kWh"],
              ["30%", "about 29 kg", "about 71 kg", "about 19 kWh"],
              ["40%", "about 39 kg", "about 61 kg", "about 26 kWh"],
            ],
          },
          note: "Moisture as a share of the wet weight. The heat is only what evaporates the water, about 2,380 kJ a kilogram at 50 °C; heating the product and the air that leaves the dryer warm come on top. We build batch dryers for 5 to 200 kg of wet product.",
        }}
        stories={[
          {
            title: "How a fluid bed dries",
            text: [
              "Hot air is blown up through a perforated plate under the product. At the right air speed the particles lift and float, moving like a boiling liquid, so every particle is surrounded by hot air instead of lying in a heap. That is why a fluid bed dries in a fraction of the time a tray dryer takes, and dries evenly. The air speed that does this ranges from 0.2 to 1.2 m/s, depending on the product (Tetra Pak Dairy Processing Handbook).",
              "As the surface water goes, the product warms and the air leaving the bed gets hotter, which shows the operator how far the batch has gone. Inlet air temperature and airflow are both adjustable, so heat-sensitive products such as herbal extracts and nutraceuticals can be dried with cooler air. Bag filters at the top of the dryer keep the fines in, and are shaken during the batch so the fines fall back into the bed.",
            ],
          },
          {
            title: "Batch or continuous",
            text: [
              "A batch fluid bed dryer takes a charge of wet granules, dries it and is emptied, ready for the next. It suits pharmaceutical granulation and plants that dry many products in smaller lots, and our dryers are designed for easy loading and unloading and easy cleaning between batches.",
              "Continuous fluid beds dry a stream of product. Static beds suit products that fluidise easily and need the higher air speeds; products with a wide spread of particle sizes are better moved along on a vibrating bed (Tetra Pak). After our spray dryers, a stationary fluid bed and a vibro fluid bed together give three-stage drying.",
            ],
          },
          {
            title: "What it dries",
            text: [
              "Pharmaceutical powders and granules; food, beverage and dairy powders; chemical and speciality chemical products; nutraceutical and nutritional powders; herbal and botanical extracts; and granulated products of every kind. The table above gives the water a batch must lose; the time it takes depends on how hot the product may get and how readily it gives up water.",
              "Tell us the product, its moisture going in and coming out, the batch size and how hot it may get, and we'll size the dryer and its air heater. Temperature and process control come as standard, with PLC and HMI automation if you want it. The air can be heated by steam, electricity or thermic fluid.",
            ],
          },
        ]}
        specs={[
          ["Material", "SS 304 or SS 316, hygienic construction"],
          ["Drying", "Uniform, through controlled hot-air distribution"],
          ["Air", "Adjustable temperature and airflow"],
          ["Control", "Temperature and process control; PLC and HMI options"],
          ["Handling", "Easy loading and unloading; easy cleaning and maintenance"],
          ["Capacity", "Built to your production. Batches of 5 to 200 kg of wet product."],
          ["Air heating", "Steam, electric or thermic fluid"],
          ["Exhaust filter", "Bag filters, shaken during the batch to return fines to the bed"],
          ["Uses", "Pharmaceutical powders and granules, food and beverage powders, dairy powders, chemicals, nutraceuticals, herbal and botanical extracts, granulation"],
        ]}
        faq={[
          ["How is a fluid bed dryer better than a tray dryer?", "In a tray dryer the product lies still and dries from the surface down. In a fluid bed every particle floats in hot air, so drying is much faster and more even."],
          ["How much water will a batch give up?", "100 kg of granules at 20% moisture dried to 2% gives up about 18 kg of water and leaves about 82 kg of dry product."],
          ["Can it dry heat-sensitive products?", "Yes. The inlet air temperature and airflow are adjustable, so the product can be dried with cooler air for longer."],
          ["Fluid bed or vibro fluid bed?", "A batch fluid bed for granules and smaller lots. A vibro fluid bed for continuous drying, and for products with a wide spread of particle sizes that don't float evenly on air alone."],
        ]}
        files={[["Spray dryer", "downloads/Spray%20Dryer.pdf", "530 KB"]]}
        related={[
          ["Vibro fluid bed dryer", "vibro-fluid-bed-dryer.html"],
          ["Spray dryers", "spray.html"],
          ["Powder handling", "powder-handling.html"],
          ["Ribbon blenders", "blenders.html"],
        ]}
      />
    </Site>
  );
}
