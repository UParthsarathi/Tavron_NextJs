import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

const dir = "assets/img/spray/";

export default function Page() {
  return (
    <Site
      title="Spray Dryer Manufacturer in Chennai, India | Tavron Engineers"
      description="Spray dryers from 5 to 1,500 kg/hr water evaporation for milk, whey, coffee, fruit and pharmaceutical powders, plus lab and table-top dryers from 2 kg/hr."
      ogType="product"
      path="spray.html"
      image="assets/img/projects/MilkProcessing/milkpro5b.jpg"
      active="menu_spray"
      wa="to discuss a spray dryer"
    >
      <Product
        name="Spray dryers"
        category="Spray dryer"
        intro="Spray dryers that turn milk, whey, coffee, fruit and pharmaceutical liquids into powder with a steady particle size and moisture. From 5 to 1,500 kg/hr of water evaporation, with lab and table-top models from 2 kg/hr."
        photo={["assets/img/projects/MilkProcessing/milkpro5b.jpg", 700, 538, "Rendering of a multi-floor spray dryer plant with drying chamber and cyclone"]}
        facts={[["Water evaporation", "5 to 1,500 kg/hr"], ["Lab and table-top", "2 to 25 kg/hr"], ["Atomisation", "Rotary, nozzle, two-fluid"], ["Control", "PLC and SCADA"]]}
        range={{
          title: "Three sizes of dryer",
          table: {
            head: ["Dryer", "Water evaporation", "For"],
            rows: [
              ["Production spray dryer", "5 to 1,500 kg/hr", "Milk, whey, coffee and tea, fruit pulps and juices, pharmaceuticals"],
              ["Lab model", "2 to 25 kg/hr", "Research institutes, R&D and teaching; electric heater as standard"],
              ["Table-top", "2 to 25 kg/hr", "Bench-size trials, with an American-made nozzle"],
            ],
          },
          note: "Capacity is given as water evaporation: the kilograms of water the dryer removes each hour.",
        }}
        stories={[
          {
            title: "How a spray dryer works",
            img: [`${dir}lab-model-spray-dryer.jpg`, 500, 563, "Lab model spray dryer with chamber and cyclone"],
            text: [
              "The liquid is broken into fine droplets by a rotary atomiser or a nozzle and sprayed into a chamber of hot air. The water evaporates in seconds and the droplets fall as dry particles. The dryer suits heat-resistant and heat-sensitive products alike.",
              "Hot air can come from steam radiators, a direct or indirect oil-fired heater, thermic fluid or an electric heater, and a closed loop is available for special applications. Powder density and moisture can be set and held, and powder quality stays constant through the run even as the feed varies.",
            ],
          },
          {
            title: "Finishing the powder and cleaning the air",
            text: [
              "A vibro fluid bed below the chamber is the second drying stage: hot air and vibration move the powder along evenly and take out the last moisture, and a static fluid bed finishes and cools it. Vibration, airflow and air temperatures are all adjustable.",
              "Cyclones separate the powder from the air, and a wet scrubber and bag filters clean the air to meet local pollution standards. Clean the chamber, ducts and cyclones at the end of each run, because powder left on hot surfaces can scorch.",
            ],
          },
          {
            title: "Sizing a dryer",
            text: [
              "Work out how much water must be removed each hour from the feed rate and its solids. Concentrating the feed in an evaporator first leaves far less water to dry.",
              "A rotary atomiser handles a wide range of feeds; nozzles give a coarser, more even particle. Tell us the product, its solids, the powder you need and the heating you have on site, and we will size the dryer.",
            ],
            cta: ["Talk to us about your product", "contact.html"],
          },
        ]}
        specs={[
          ["Capacity", "5 to 1,500 kg/hr water evaporation"],
          ["Lab and table-top", "2 to 25 kg/hr"],
          ["Atomisation", "Rotary atomiser, nozzle or two-fluid"],
          ["Drying stages", "Second stage on a vibro fluid bed; third stage on a static fluid bed"],
          ["Hot air", "Steam radiators, direct or indirect oil-fired, thermic fluid, or electric heater"],
          ["Closed loop", "On request, for special applications"],
          ["Fluid bed dryer", "On request"],
          ["Powder separation", "Single or multiple cyclones; wet scrubber and bag filters"],
          ["Vibro fluid bed", "Conidur-type perforated sheet, spring-mounted legs; PLC and HMI option"],
          ["Material", "SS 304 or SS 316; cyclones also in carbon steel"],
          ["Control", "Fully automatic, PLC and SCADA"],
        ]}
        faq={[
          ["What does kg/hr water evaporation mean?", "The kilograms of water the dryer removes each hour. It is the standard way to size a spray dryer."],
          ["Do you make small dryers for labs?", "Yes. Lab and table-top spray dryers from 2 to 25 kg/hr, for research institutes, R&D and teaching."],
          ["Can you control the powder's moisture and density?", "Yes. Product density and moisture content can be controlled."],
        ]}
        files={[
          ["Spray dryer", "downloads/Spray%20Dryer.pdf", "530 KB"],
          ["Table-top spray dryer", "downloads/Table%20Top%20Spray%20Dryer.pdf", "675 KB"],
          ["Evaporator and spray dryer", "downloads/EvaporatorSprayDryer.pdf", "11.1 MB"],
          ["Coffee and tea extract evaporator and spray dryer", "downloads/Cofee%20Tea%20Extract%20Evaporator%20and%20Spray%20Dryer.pdf", "672 KB"],
        ]}
        related={[
          ["Spray dryer plants", "spraydryerplant.html"],
          ["Evaporators", "evaporators.html"],
          ["Milk powder plant", "milkpowder.html"],
        ]}
      />
    </Site>
  );
}
