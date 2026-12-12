import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title={"Curd & Yogurt Plant Manufacturer | Turnkey Dairy Plants | Tavron Engineers"}
      description="Curd and yogurt plants with HTST pasteurizers, insulated process tanks, plate heat exchangers, sanitary pumps and CIP, from Tavron Engineers, Chennai."
      path="CurdYogurtProcessing.html"
      image="assets/img/projects/MilkProcessing/milkpro7b.jpg"
      active="menu_curdandyogurt"
      wa="to discuss a curd and yogurt plant"
    >
      <Plant
        crumb="Curd & yogurt"
        title="Curd and yogurt plants"
        intro="From milk to filling: HTST pasteurisation from 50 to 30,000 LPH, insulated process tanks of 2,000 to 10,000 L, a plate cooler, sanitary pumps and CIP, built into one plant."
        facts={[
          ["Pasteurisation", "HTST, 50 to 30,000 LPH"],
          ["Process tanks", "2,000 to 10,000 L"],
          ["Construction", "SS 304 / SS 316"],
          ["Cleaning", "CIP, PLC with SCADA"],
        ]}
        photo={photos.htst}
        equipment={[
          { name: "HTST pasteuriser", text: "50 to 30,000 LPH. Plate heat exchanger with SS 304 or SS 316 plates and glue-free NBR or EPDM gaskets.", href: "pasteurisers.html", img: photos.htst },
          { name: "Process tanks", text: "Insulated, 2,000 to 10,000 L, with a geared agitator, temperature transmitter and hygienic valves. The culture is added here.", href: "tanks.html", img: photos.tank },
          { name: "Pumps", text: "Open-impeller, made for viscous products like stirred curd.", href: "pumps.html", img: photos.pumps },
          { name: "Plate cooler", text: "Cools stirred curd and yogurt with ice water before filling.", href: "plateheat.html", img: photos.phe },
          { name: "CIP unit", text: "On PLC with SCADA.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Pasteurisation", "HTST, 50 to 30,000 LPH"],
          ["Process tanks", "2,000 to 10,000 L, insulated"],
          ["Set curd", "Filled into cups once the culture is added; sets in the cup"],
          ["Stirred curd and yogurt", "Set in the process tanks, stirred, cooled through the plate cooler, then filled"],
          ["Construction", "SS 304 / SS 316; NBR or EPDM gaskets"],
          ["Cleaning", "CIP, PLC with SCADA"],
        ]}
        also={[
          ["Liquid milk", "milkprocessing.html"],
          ["Flavoured milk", "FlavouredMilkProcessing.html"],
          ["Paneer", "PaneerProcessing.html"],
        ]}
        faq={[
          ["What capacities do you build?", "Pasteurisation from 50 to 30,000 litres an hour, with process tanks of 2,000 to 10,000 L."],
          ["Can one plant make both curd and yogurt?", "Yes. Both start from the same pasteurised milk in the process tanks: set curd goes to cups, and stirred curd and yogurt are cooled and then filled."],
          ["What are the process tanks like?", "PUF insulated, in SS 304 or SS 316, with a geared agitator, temperature transmitter, hygienic valves and a spray ball for CIP. A level transmitter is optional."],
          ["Manual or automatic?", "The pasteurizer comes in manual or automatic versions, and the CIP runs on PLC with SCADA."],
          ["What do you need from me for a quote?", "How much milk a day, in litres; your products and packs, curd, yogurt or both; and the site, with its building, space and utilities. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning a curd and yogurt plant?",
          ask: "how much milk you handle a day, your products and packs, and your site",
          files: [
            ["Curd plant brochure", "downloads/Curd.pdf", "973 KB"],
            ["Liquid milk plants", "milkprocessing.html"],
            ["Flavoured milk plants", "FlavouredMilkProcessing.html"],
          ],
        }}
        wa="to discuss a curd and yogurt plant"
      />
    </Site>
  );
}
