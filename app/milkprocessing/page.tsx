import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

// Every figure here is from Tavron's own brochures and site: the milk plant, refrigeration and tank
// brochures, the dairy page, the About page and the clients page. Nothing is estimated.
// Reception, separator, homogeniser, pasteurised tanks and packing have no real photo yet.

export default function Page() {
  return (
    <Site
      title="Liquid Milk Processing Plant Manufacturer | Turnkey Dairy Plants | Tavron Engineers"
      description="Turnkey liquid milk plants for 1,000 to 5,00,000 litres a day: reception, chilling, storage, separation, HTST pasteurisation, packing, ice water and CIP, by Tavron Engineers, Chennai."
      ogDescription="Turnkey liquid milk plants for 1,000 to 5,00,000 litres a day, from reception to packing, designed and commissioned by Tavron."
      path="milkprocessing.html"
      image="assets/img/projects/MilkProcessing/milkpro7b.jpg"
      active="menu_milk"
      wa="to discuss a liquid milk plant"
    >
      <Plant
        crumb="Liquid milk"
        title="Liquid milk processing plants"
        intro="Reception to packing for 1,000 to 5,00,000 litres of milk a day. We design, build and commission the whole plant."
        photo={photos.htst}
        facts={[
          ["Milk a day", "1,000 to 5,00,000 L"],
          ["Pasteurisation", "HTST, 50 to 30,000 LPH"],
          ["Operation", "Manual, or PLC with SCADA"],
          ["Cleaning", "CIP"],
        ]}
        equipment={[
          { name: "Milk reception", text: "Cans over a can conveyor and tipper into a dump tank, or insulated road tankers of 5,000 to 20,000 L.", href: "tanks.html" },
          { name: "Raw milk chiller", text: "Plate chiller, cooling the milk with ice water as it comes in.", href: "plateheat.html", img: photos.phe },
          { name: "Raw milk silos", text: "Insulated, 2,000 to 1,00,000 L.", href: "tanks.html", img: photos.tank },
          { name: "Cream separator", text: "Sets the fat for toned, double-toned, standardised or full-cream milk." },
          { name: "Homogeniser", text: "Breaks up the fat so the cream doesn't rise in the pack." },
          { name: "HTST pasteuriser", text: "At least 74 °C for 20 seconds, with regeneration. 50 to 30,000 LPH, skid or floor mounted.", href: "pasteurisers.html", img: photos.htst },
          { name: "Pasteurised milk tanks", text: "Insulated, 2,000, 3,000, 5,000 or 10,000 L.", href: "tanks.html" },
          { name: "Pouch packing", text: "Form-fill-seal pouch machines." },
          { name: "Ice bank", text: "Freon up to 20,000 L a day, ammonia from 10,000 L a day. Stores enough ice for the full day's milk.", href: "RefrigerationEquipments.html", img: ["assets/img/projects/LiquidEggProcessing/IBT.jpg", 500, 361, "Freon ice bank tank with condensing units"] },
          { name: "Pumps", text: "SS centrifugal pumps for milk transfer.", href: "pumps.html", img: photos.pumps },
          { name: "CIP unit", text: "Single or multi-circuit, automatic or semi-automatic. Cleans tanks, pasteuriser, pumps and lines in place.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Milk a day", "1,000 to 5,00,000 L, larger on request"],
          ["HTST pasteuriser", "50 to 30,000 LPH, at least 74 °C for 20 s"],
          ["Milk tankers", "5,000 to 20,000 L"],
          ["Storage", "Tanks of 2,000 to 10,000 L, silos up to 1,00,000 L, PUF insulated"],
          ["Refrigeration, up to 20,000 L a day", "Freon ice bank (R22, R404A or another Freon), scroll or reciprocating compressors"],
          ["Refrigeration, 10,000 L a day and up", "Ammonia ice bank; return water chiller, falling film chiller or glycol system as options"],
          ["Control", "Manual, or automatic on PLC with a SCADA screen of the whole line"],
          ["CIP", "Single or multi-circuit, automatic or semi-automatic, rotary spray balls in tanks"],
          ["Materials", "SS 304 or SS 316; SS 316 for CIP; NBR or EPDM plate gaskets"],
          ["Products", "Toned, double-toned, standardised and full-cream milk"],
        ]}
        also={[
          ["Curd and yogurt", "CurdYogurtProcessing.html"],
          ["Flavoured milk", "FlavouredMilkProcessing.html"],
          ["Paneer", "PaneerProcessing.html"],
          ["Butter and ghee", "ButterProcessing.html"],
          ["Milk powder", "milkpowder.html"],
        ]}
        faq={[
          ["Should the plant be manual or automatic?", "We build both. Automatic plants run on PLC, with a SCADA screen showing the whole line. Tell us your capacity and staffing and we'll suggest one."],
          ["Freon or ammonia refrigeration?", "It depends on the milk a day. A Freon ice bank suits 1,000 to 20,000 litres a day; ammonia suits 10,000 to 5,00,000 litres a day and more. Between 10,000 and 20,000 litres a day, either can work."],
          ["Can the plant make curd, paneer or ghee later?", "Yes. We also build curd, flavoured milk, paneer, butter and ghee lines, and plants are built modular so they can grow with the business. The cream from the separator can feed a butter and ghee line."],
          ["What do you need from me for a quote?", "How much milk a day, in litres; your product mix; and the site, with its building, space and utilities. We come back with a scheme and a budget."],
          ["What happens after the plant is handed over?", "We support it: contract or resident maintenance, replacement of worn equipment, and upgrades of controls and software."],
        ]}
        close={{
          title: "Planning a liquid milk plant?",
          ask: "how much milk you handle a day, your product mix and your site",
          files: [
            ["Milk plant brochure", "downloads/Milk%20Plant.pdf", "1.8 MB"],
            ["Milk powder plants", "milkpowder.html"],
            ["Curd and yogurt plants", "CurdYogurtProcessing.html"],
          ],
        }}
        wa="to discuss a liquid milk plant"
      />
    </Site>
  );
}
