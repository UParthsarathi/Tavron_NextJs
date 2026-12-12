import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

const dir = "assets/img/tank/";

export default function Page() {
  return (
    <Site
      title={"Milk Silo & Milk Storage Tank Manufacturer in Chennai, India | Tavron Engineers"}
      description="Insulated SS 304 / SS 316 milk storage tanks from 2,000 L, milk silos up to 1,00,000 L and road milk tankers, with spray-ball CIP and hygienic valves."
      ogType="product"
      path="tanks.html"
      image={`${dir}VerticalMilkStorageTank.jpg`}
      active="menu_tanks"
      wa="a quotation for a milk storage tank"
    >
      <Product
        name="Milk silos and storage tanks"
        category="Milk storage tank"
        intro="Insulated stainless-steel tanks that hold milk and other liquids between stages without letting them warm up, separate or pick up contamination. Storage tanks from 2,000 L, silos up to 1,00,000 L, and road milk tankers."
        photo={[`${dir}VerticalMilkStorageTank.jpg`, 600, 688, "Row of outdoor vertical milk storage tanks"]}
        facts={[["Capacity", "2,000 to 1,00,000 L"], ["Material", "SS 304, 316 or 316L"], ["Insulation", "PUF"], ["Cleaning", "Spray ball CIP"]]}
        range={{
          title: "Four kinds of tank",
          label: "Tank type",
          items: [
            { tab: "Horizontal", name: "Horizontal storage tank", text: "An insulated tank on legs with adjustable ball feet, in one or two compartments. Suits buildings without much height.", img: [`${dir}HorizontalMilkStorageTank.jpg`, 600, 398, "Horizontal milk storage tank on legs with three agitators"], data: [["Capacities", "2,000, 3,000, 5,000, 10,000, 15,000, 20,000 L"]], link: ["Horizontal tank brochure, PDF", "downloads/HMST.pdf"] },
            { tab: "Vertical", name: "Vertical storage tank", text: "Saves floor space; can stand outdoors in a row.", img: [`${dir}VerticalMilkStorageTank.jpg`, 600, 688, "Row of outdoor vertical milk storage tanks"], data: [["Capacities", "2,000, 3,000, 5,000, 10,000, 15,000 L"]], link: ["Vertical tank brochure, PDF", "downloads/Vertical%20Milk%20Storage%20Tanks.pdf"] },
            { tab: "Milk silo", name: "Milk silo", text: "A tall vertical silo for indoor or outdoor installation, with a side agitator and an instrument panel as options.", img: [`${dir}MilkSilos.jpg`, 312, 627, "Vertical stainless-steel milk silo"], data: [["Capacities", "15,000, 20,000, 30,000, 40,000, 50,000, 60,000, 1,00,000 L"]], link: ["Milk silo brochure, PDF", "downloads/Milk%20Silo.pdf"] },
            { tab: "Road tanker", name: "Road milk tanker", text: "A multi-compartment barrel balanced for easy driving, with a catwalk and hygienic valves in valve boxes.", img: [`${dir}RoadMilkTanker.jpg`, 545, 375, "Stainless-steel road milk tanker on a truck"], data: [["Capacities", "5,000, 9,000, 15,000, 20,000 L"]], link: ["Road tanker brochure, PDF", "downloads/Road%20Milk%20Tanker.pdf"] },
          ],
          note: "Custom tanks are built from 50 L, to your design or the standard you specify.",
        }}
        stories={[
          {
            title: "Keeping the product as it came in",
            text: [
              "Every tank is insulated with PUF so the product holds its temperature, and an agitator on a geared motor keeps milk mixed so the cream does not rise. A rotary spray ball cleans the whole inside surface in place, and the inside is polished from 80 to 220 grit to suit the product.",
              "Where the tank has to cool or heat the product itself, it can carry direct expansion coils, or a laser-welded dimple, limpet or conventional jacket. A temperature transmitter and indicator are standard, with a level transmitter as an option.",
            ],
          },
          {
            title: "Choosing a tank",
            text: [
              "Size the tank for the largest quantity it has to hold at once: a full day's reception, or the batch waiting for the next process. Horizontal tanks suit low buildings; vertical tanks and silos save floor space, and silos can stand outdoors with only the outlet end inside.",
              "Keep the air vent clear so the tank can breathe as it fills and empties, since a blocked vent can damage a tank, and keep the insulation cladding sealed, because wet insulation loses its effect.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
        ]}
        specs={[
          ["Material", "SS 304, SS 316 or SS 316L"],
          ["Insulation", "PUF"],
          ["Polish", "80 to 220 grit"],
          ["Build", "Custom, or to the standard you specify; from 50 L"],
          ["Cooling", "Direct expansion coils, on request"],
          ["Jackets", "Laser-welded dimple, limpet or conventional, on request"],
          ["Agitator", "Geared motor of a reputed make; side agitator option on silos"],
          ["Cleaning", "Rotary spray ball covering the whole tank, for CIP"],
          ["Instruments", "Temperature transmitter and indicator; level transmitter optional"],
          ["Valves", "Hygienic air vent and outlet valves"],
          ["Products", "Milk, cream, ice cream mix, ghee, vegetable oils, DM water, CIP solutions"],
        ]}
        faq={[
          ["What is the largest silo you build?", "Up to 1,00,000 L, for indoor or outdoor installation."],
          ["Can a storage tank cool the milk itself?", "Yes, with direct expansion coils on request, or a dimple jacket for heating and cooling."],
          ["Do you build tanks for products other than milk?", "Yes: cream and ice cream mix, ghee, vegetable oils, DM water and CIP solutions."],
          ["What do you need from me for a quotation?", "The product, the volume, whether the tank stands indoors or outdoors, whether it must cool or heat, and the instruments and valves you need."],
        ]}
        files={[
          ["Milk silo", "downloads/Milk%20Silo.pdf", "233 KB"],
          ["Horizontal milk storage tank", "downloads/HMST.pdf", "179 KB"],
          ["Vertical milk storage tanks", "downloads/Vertical%20Milk%20Storage%20Tanks.pdf", "401 KB"],
          ["Milk tanks", "downloads/Milk%20Tanks.pdf", "830 KB"],
          ["Road milk tanker", "downloads/Road%20Milk%20Tanker.pdf", "258 KB"],
          ["Tanks with valve cluster", "downloads/TanksWithValveCluster.pdf", "423 KB"],
        ]}
        related={[
          ["Bulk milk coolers", "bulkCoolers.html"],
          ["Dimple jacket tanks", "dimpleJacket.html"],
          ["SS centrifugal pumps", "pumps.html"],
        ]}
      />
    </Site>
  );
}
