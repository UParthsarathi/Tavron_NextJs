import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: the tanks section of Tavron's beverage equipment brochure (downloads/Beverage
// Eqipments.pdf: SS 304/316, PUF insulation, rotary CIP spray ball, adjustable ball feet,
// geared-motor agitator, hygienic air vent, optional level transmitter, temperature transmitter and
// indicator, hygienic outlet valves) and the old tavron.net beverage page (juice lines with mixing and
// blending tanks; raw and ready syrup systems). Tavron sent no Word file, so sizes, agitators and
// jackets are asked below. Agitator choice is general mixing practice. The syrup table uses sugar
// solution densities at 20 °C: 1.2296 (50 °Brix), 1.2865 (60), 1.3190 (65) kg/L.
// {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/mixing-tanks/";

export default function Page() {
  return (
    <Site
      title="Mixing Tank Manufacturer in Chennai, India | Tavron Engineers"
      description="Stainless-steel mixing and blending tanks with agitators for juices, syrups, flavoured milk and powders. Choosing the agitator, dissolving sugar and powders, and sugar for syrup by °Brix."
      ogType="product"
      path="mixing-tanks.html"
      image={`${dir}mixing-tanks.jpg`}
      active="menu_mixingTanks"
      wa="a quotation for a mixing tank"
    >
      <Product
        name="Mixing tanks"
        category="Mixing tank"
        intro="Stainless-steel tanks with agitators for blending liquids, dissolving sugar and powders and keeping pulp in suspension, for juices, syrups, flavoured milk and similar products. A CIP spray ball, hygienic outlet and temperature instruments are built in."
        photo={[`${dir}mixing-tanks.jpg`, 617, 759, "Two stainless-steel mixing tanks with top-mounted agitator drives and ladders"]}
        facts={[["Material", "SS 304 or SS 316"], ["Agitator", "Geared motor drive"], ["Cleaning", "Rotary CIP spray ball"], ["Sizes", "{{Mixing tank sizes}}"]]}
        range={{
          title: "Sugar for 1,000 litres of syrup",
          lead: "Syrup for juices and soft drinks is sugar dissolved in water to a set strength in °Brix, the percentage of sugar by weight. Syrup is heavier than water, so a litre of it holds more sugar than you might expect.",
          table: {
            head: ["Strength", "Syrup weight", "Sugar", "Water"],
            rows: [
              ["50 °Brix", "about 1,230 kg", "about 615 kg", "about 615 kg"],
              ["60 °Brix", "about 1,285 kg", "about 770 kg", "about 515 kg"],
              ["65 °Brix", "about 1,320 kg", "about 855 kg", "about 460 kg"],
            ],
          },
          note: "From standard sugar-solution densities at 20 °C. Leave headroom above the working volume for the agitator's swirl and any foam. {{Working volume you allow in each tank size}}",
        }}
        stories={[
          {
            title: "Matching the agitator to the job",
            img: [`${dir}mixing-tank.jpg`, 420, 594, "Vertical stainless-steel tank with agitator motor on the top dish and a side ladder"],
            text: [
              "Thin liquids such as juice, milk and syrup mix best with a fast propeller or turbine. Left alone, a fast agitator in a round tank just spins the liquid round in a vortex that mixes little and draws in air; baffles on the wall, or an agitator set off-centre, turn that swirl into top-to-bottom flow.",
              "Thick products such as creams, sauces and concentrated mixes need a slow anchor agitator that sweeps the whole wall, often with scrapers to stop product sticking where a jacket heats it. Powders such as milk powder, cocoa and stabilisers form lumps unless they are pulled under the surface and sheared apart, which is what a high-shear mixer or powder funnel is for. {{Agitators you offer: propeller, turbine, anchor with scrapers, high-shear?}}",
            ],
          },
          {
            title: "Dissolving sugar and powders",
            text: [
              "Add solids to liquid that is already moving, at a steady rate, rather than tipping them in at once: a heap on the bottom dissolves slowly and can stay behind as a sticky layer. Sugar dissolves faster in warm water, which is why syrup tanks are often heated, and the syrup is cooled again before it is blended.",
              "Air whipped in while mixing makes foam and, in milk and juice, dulls flavour and colour over time, so keep the agitator well under the surface and don't run it faster than the job needs. Check the strength with a refractometer before releasing a batch: it reads °Brix directly.",
            ],
          },
          {
            title: "Build and fittings",
            text: [
              "Our tanks are SS 304 or SS 316 on legs with adjustable ball feet, with a rotary spray ball for CIP, a hygienic air vent, hygienic outlet valves and a temperature transmitter and indicator; a level transmitter is optional. PUF insulation keeps a heated or cooled batch at temperature. {{Is a heating or cooling jacket available on mixing tanks?}}",
              "We build mixing and blending tanks as part of complete juice lines, and of raw and ready syrup systems for carbonated drinks. Tell us the product, the batch size and what has to dissolve, and we'll suggest the agitator and the tank.",
            ],
          },
        ]}
        specs={[
          ["Material", "SS 304 or SS 316"],
          ["Agitator", "Geared motor drive. {{Agitators you offer: propeller, turbine, anchor with scrapers, high-shear?}}"],
          ["Cleaning", "Rotary CIP spray ball"],
          ["Instruments", "Temperature transmitter and indicator; level transmitter optional"],
          ["Insulation", "PUF"],
          ["Vent", "Hygienic air vent"],
          ["Outlet", "Hygienic valves"],
          ["Feet", "Adjustable ball feet"],
          ["Sizes", "{{Mixing tank sizes}}"],
          ["Motor power", "{{Agitator motor power for each size, kW}}"],
          ["Jacket", "{{Is a heating or cooling jacket available on mixing tanks?}}"],
        ]}
        faq={[
          ["Which agitator do I need?", "For thin liquids like juice, milk and syrup, a fast propeller or turbine with baffles. For thick products, a slow anchor with scrapers. For powders and emulsions, a high-shear mixer. Tell us the product and we'll suggest one."],
          ["How do I stop powder forming lumps?", "Add it steadily into liquid that is already moving, and draw it under the surface with a high-shear mixer or powder funnel rather than tipping it on top."],
          ["How much sugar makes 1,000 litres of 60 °Brix syrup?", "About 770 kg of sugar and 515 kg of water, which make about 1,285 kg of syrup."],
          ["Can it be cleaned in place?", "Yes. A rotary spray ball covers the inside of the tank, so it cleans with the rest of the line."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[["Beverage equipment", "downloads/Beverage%20Eqipments.pdf", "1.2 MB"]]}
        related={[
          ["Process tanks", "process-tanks.html"],
          ["Ribbon blenders", "blenders.html"],
          ["Beverage processing plant", "beverage.html"],
          ["Flavoured milk plant", "FlavouredMilkProcessing.html"],
        ]}
      />
    </Site>
  );
}
