import { Product } from "@/components/Product";
import type { Img, Item } from "@/components/ModelPicker";
import { Site } from "@/components/Site";

const dir = "assets/img/coolers/";

const vo: Img = [`${dir}bulk-milk-cooler-vertical-open-tank.jpg`, 1000, 945, "Vertical open tank bulk milk cooler with agitator and condensing unit"];
const ho: Img = [`${dir}bulk-milk-cooler-horizontal-open-tank.jpg`, 1100, 795, "Horizontal open tank bulk milk cooler with a half-round stainless-steel body"];
const hc: Img = [`${dir}bulk-milk-cooler-closed-tank-control-panel.jpg`, 1100, 933, "Horizontal closed tank bulk milk cooler with control panel and condensing units"];

const types = {
  vo: ["Vertical open tank", "A round open tank with a top-mounted agitator and its own condensing unit.", vo, "vertical-tank-dimension-drawing.jpg"],
  ho: ["Horizontal open tank", "A half-round tank with lift-up lids, easy to fill and to look into.", ho, "horizontal-open-tank-dimension-drawing.jpg"],
  hc: ["Horizontal closed tank", "A fully enclosed tank with a control panel and access ladder, cleaned in place by a spray ball.", hc, "horizontal-closed-tank-dimension-drawing.jpg"],
} as const;

const sizes: [string, keyof typeof types, string][] = [
  ["300 L", "vo", "820 diameter × 625 high"],
  ["500 L", "vo", "1000 diameter × 750 high"],
  ["1,000 L", "ho", "1100 wide × 1800 long"],
  ["2,000 L", "ho", "1400 wide × 2100 long"],
  ["3,000 L", "hc", "1450 high × 2000 long"],
  ["5,000 L", "hc", "1600 high × 2600 long"],
  ["10,000 L", "hc", "1800 high × 4000 long"],
];

const items: Item[] = sizes.map(([cap, key, dims]) => {
  const [name, text, img, drawing] = types[key];
  return {
    tab: cap,
    name: `${cap}, ${name.toLowerCase()}`,
    text,
    img: [...img],
    data: [["Capacity", cap], ["Tank type", name], ["Size (mm)", dims]],
    link: ["View the dimension drawing", `${dir}${drawing}`],
  };
});

export default function Page() {
  return (
    <Site
      title="Bulk Milk Cooler Manufacturer in Chennai, India | Tavron Engineers"
      description="DX bulk milk coolers (BMC) from 300 L to 10,000 L, made in Chennai. SS 304 / SS 316 milk chilling tanks with laser-welded pillow plate, conforming to ISO 5708."
      ogType="product"
      ogDescription="DX bulk milk coolers from 300 L to 10,000 L. SS 304 / SS 316 tanks with laser-welded pillow plate, conforming to ISO 5708."
      path="bulkCoolers.html"
      image={`${dir}bulk-milk-cooler-open-tanks-condensing-units.jpg`}
      active="menu_bulkCoolers"
      wa="a quotation for a bulk milk cooler"
    >
      <Product
        name="Bulk milk coolers"
        category="Bulk milk cooler"
        intro="Stainless-steel tanks that cool raw milk as it comes in and hold it at 3–4 °C until it is processed or collected. Seven sizes from 300 to 10,000 litres, for farms, collection and chilling centres, and dairy plants."
        photo={[`${dir}bulk-milk-cooler-open-tanks-condensing-units.jpg`, 1086, 724, "Two Tavron horizontal open tank bulk milk coolers with lids raised, beside their condensing units"]}
        facts={[["Capacity", "300 to 10,000 L"], ["Cooling", "Direct expansion"], ["Milk held at", "3–4 °C"], ["Standard", "ISO 5708"]]}
        range={{
          title: "Seven sizes, three tank types",
          lead: "Pick a capacity to see the tank, its size and its drawing.",
          label: "Tank capacity",
          items,
          note: "Sizes are indicative. Certified GA drawings are issued with each order.",
        }}
        stories={[
          {
            title: "Cooling through the tank wall",
            img: vo,
            text: [
              "The cooling surface of the tank is laser-welded pillow plate: two stainless-steel sheets welded together with channels between them. Refrigerant flows through those channels, right against the milk, so heat leaves the milk through a single thin wall.",
              "This is direct expansion. There is no ice water in between, which is why the milk cools fast. A hermetically sealed compressor in a condensing unit of a reputed make does the work, and an agitator on a gearbox from an internationally known brand keeps the milk moving so it cools evenly.",
            ],
          },
          {
            title: "Built to ISO 5708, cleaned in place",
            img: [`${dir}bulk-milk-cooler-horizontal-closed-tank.jpg`, 1200, 900, "End view of a Tavron horizontal closed tank bulk milk cooler with access ladder"],
            text: [
              "Our coolers conform to ISO 5708, the international standard for refrigerated bulk milk tanks. It covers how they are designed, built and tested, and how they must perform. The inner shell is SS 304 or SS 316.",
              "Closed tanks are cleaned in place by a rotary spray ball that reaches the whole inside surface; open tanks can have one as an option. A digital controller shows the milk temperature at all times, and PLC and HMI control is available.",
            ],
          },
          {
            title: "Choosing the right size",
            img: [`${dir}bulk-milk-cooler-factory-row.jpg`, 540, 360, "Row of Tavron bulk milk coolers with their condensing units"],
            text: [
              "Size the tank for all the milk it holds before it is emptied, not for a single collection. If milk comes in morning and evening and the tanker calls once a day, the tank has to hold both.",
              "How fast a delivery cools depends on the refrigeration as much as on the tank. Tell us your daily volume, your largest single delivery and how quickly it must be cooled, and we will size the tank and the condensing unit together.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
        ]}
        specs={[
          ["Capacity", "300, 500, 1,000, 2,000, 3,000, 5,000 and 10,000 L"],
          ["Tank types", "Vertical open, horizontal open, horizontal closed"],
          ["Milk temperature", "3–4 °C"],
          ["Cooling", "Direct expansion (DX)"],
          ["Cooling surface", "Laser-welded pillow plate"],
          ["Inner shell", "SS 304 or SS 316"],
          ["Compressor", "Hermetically sealed, in a condensing unit of a reputed make"],
          ["Agitator", "On a gearbox of an internationally known brand"],
          ["Controls", "Digital temperature controller; PLC and HMI optional"],
          ["Cleaning", "CIP with rotary spray ball; optional on open tanks"],
          ["Feet", "Adjustable ball feet"],
          ["Standard", "Conforms to ISO 5708"],
          ["Ice bank cooler", "On request"],
        ]}
        faq={[
          ["Can a bulk milk cooler store milk, or only cool it?", "Both. It cools the milk as it comes in and then holds it at 3–4 °C until it is processed or collected."],
          ["Can the tank be cleaned in place?", "Yes. Closed tanks are cleaned by a rotary spray ball that reaches the whole inside surface, and open tanks can have one as an option."],
          ["Do you also supply ice bank coolers?", "Yes, an ice bank system cooler is available on request."],
          ["What do you need from me for a quotation?", "Your daily milk volume, how many collections and pick-ups there are each day, your largest single delivery, how quickly it must be cooled, and where the tank and condensing unit will stand."],
        ]}
        files={[["Bulk milk cooler brochure", "downloads/Bulk%20Milk%20Cooler.pdf", "625 KB"]]}
        related={[
          ["Milk silos and storage tanks", "tanks.html"],
          ["Refrigeration systems", "RefrigerationEquipments.html"],
          ["Liquid milk processing plant", "milkprocessing.html"],
        ]}
      />
    </Site>
  );
}
