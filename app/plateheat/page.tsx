import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title="Plate Heat Exchanger Manufacturer in Chennai, India | Tavron Engineers"
      description="Gasketed and semi-welded plate heat exchangers for inline heating, cooling and pasteurising of milk, juice and food liquids, 50 to 30,000 LPH. Made in Chennai."
      ogType="product"
      ogDescription="Gasketed and semi-welded plate heat exchangers for inline heating, cooling and pasteurising of milk, juice and food liquids, 50 to 30,000 LPH."
      path="plateheat.html"
      image="assets/img/projects/MilkProcessing/milkpro1b.jpg"
      active="menu_plateheat"
      wa="a quotation for a plate heat exchanger"
    >
      <Product
        name="Plate heat exchangers"
        category="Plate heat exchanger"
        intro="Gasketed plate heat exchangers that heat, cool and pasteurise milk, ice cream mix, juice and other liquids inline, as they flow. From 50 to 30,000 LPH, with semi-welded versions for refrigerant."
        photo={["assets/img/projects/MilkProcessing/milkpro1b.jpg", 700, 791, "Skid-mounted plate heat exchanger pasteurisers with balance tanks and pumps on the shop floor"]}
        facts={[["Capacity", "50 to 30,000 LPH"], ["Area per plate", "0.04 to 0.8 m²"], ["Plates", "SS 304, 316, 316L, titanium"], ["Cleaning", "CIP"]]}
        range={{
          title: "Two ways to build one",
          table: {
            head: ["Type", "For", "Construction"],
            rows: [
              ["Gasketed, in a battery", "All kinds of fluids; wide-gap plates for products with suspended solids", "Frame of SS clad or carbon steel"],
              ["Semi-welded", "Condensing and evaporating refrigerant; the low hold-up volume means less refrigerant in the system", "Plate pairs laser-welded on the refrigerant side, with no channel gasket there"],
            ],
          },
        }}
        stories={[
          {
            title: "Why heat through plates",
            img: ["assets/img/plateheat/phe-battery.jpg", 708, 813, "A battery of stainless-steel plate heat exchangers with their plate packs, tightening bolts and adjustable feet"],
            text: [
              "Product and medium flow on either side of thin corrugated plates, so heat moves through a large surface with a high heat-transfer coefficient. The product can be brought close to the temperature of the medium, and little product sits inside the exchanger at any time.",
              "In a pasteurizer, the hot pasteurised product can warm the cold incoming product in a regeneration section, so less heating and cooling is needed. That makes plates the usual choice across the food industry for milk, ice cream mix and similar products.",
            ],
          },
          {
            title: "Choosing plates and gaskets",
            img: ["assets/img/plateheat/phe-plates.jpg", 731, 491, "Heat exchanger plates of different sizes and chevron patterns, each with its gasket and four ports"],
            text: [
              "The flow and the temperatures on both sides decide the heat load, and from that the plate area. High-theta plates give more heat transfer but more pressure drop; low-theta plates give less of both. Products with fibre, pulp or suspended solids need wide-gap plates, and very thick products may suit a tubular exchanger better.",
              "SS 304 suits most food duty, SS 316 or 316L salty or acidic products, and titanium high-chloride liquids such as brine. Gaskets are nitrile, EPDM or Viton, chosen for the temperature and the cleaning chemicals, and fitted without glue.",
            ],
          },
          {
            title: "Cleaning and re-gasketing",
            text: [
              "The exchanger is cleaned in place by circulating caustic and acid fast enough to scrub the plates. Deposits build up fastest in the hottest section; if the medium has to run hotter to hold the product temperature, the plates need cleaning.",
              "Gaskets are the parts that wear. Open the pack at intervals and replace any that are cracked or hard; ours are glue-free, so re-gasketing needs no adhesive. When closing the pack, tighten the bolts evenly to the specified length, as over-tightening damages plates and gaskets.",
            ],
          },
        ]}
        specs={[
          ["Capacity", "50 to 30,000 LPH"],
          ["Duty", "Inline heating, cooling and pasteurising; instant chilling and heating of beverage, food and chemical products"],
          ["Plates", "SS 304, SS 316, SS 316L or titanium; other alloys on request"],
          ["Plate size", "0.04 to 0.8 m² each"],
          ["Plate pattern", "High-theta, low-theta or wide-gap"],
          ["Gaskets", "Nitrile (NBR), EPDM or Viton, chosen for the temperature; glue-free"],
          ["Frame", "SS clad or carbon steel, multi-bolt tightening"],
          ["Feet", "Adjustable ball feet"],
          ["Operation", "Manual or automatic"],
          ["Control", "PID or PLC, SCADA option"],
          ["Mounting", "Skid or floor"],
          ["Cleaning", "CIP"],
        ]}
        faq={[
          ["Plate or tubular for juice with pulp?", "Plates with wide gaps handle products with suspended solids. For very thick products, concentrates or large fibres, a tubular exchanger is usually the better choice."],
          ["What is a semi-welded plate heat exchanger for?", "Condensing and evaporating refrigerant. Plate pairs are laser-welded on the refrigerant side, so there is no gasket there."],
          ["What do you need from me for a quotation?", "The product and anything in it, the flow rate in LPH, the inlet and outlet temperatures on both sides, the heating or cooling medium on site, and the pressure drop allowed."],
        ]}
        files={[
          ["Plate and tubular heat exchangers", "downloads/PHE.pdf", "854 KB"],
          ["Heat exchangers for food, dairy, fruit pulp and beverages", "downloads/PHEPasturiser.pdf", "12.0 MB"],
        ]}
        related={[
          ["Tubular heat exchangers", "tubularheat.html"],
          ["HTST pasteurizers", "pasteurisers.html"],
          ["CIP systems", "cipsystem.html"],
        ]}
      />
    </Site>
  );
}
