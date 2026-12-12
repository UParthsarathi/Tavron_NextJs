import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

const dir = "assets/img/projects/IceCreamProcessing/";

export default function Page() {
  return (
    <Site
      title="Ice Cream Plant Manufacturer | Mix Plant, Continuous Freezer | Tavron Engineers"
      description="Ice cream plants: mix preparation to 5,000 LPH, homogenisers, HTST, ageing tanks, continuous freezers, filling and cold stores to −25 °C, batch or automatic."
      path="IcecreamProcessing.html"
      image="assets/img/projects/IceCreamProcessing/Homoginizer.jpg"
      active="menu_icecream"
      wa="to discuss an ice cream plant"
    >
      <Plant
        crumb="Ice cream"
        title="Ice cream plants"
        intro="From mix to cold store: mix preparation from 150 to 5,000 LPH, pasteurisation, homogenisers, ageing tanks, continuous freezers, filling and hardening, batch or fully automatic."
        facts={[
          ["Mix preparation", "150 to 5,000 LPH"],
          ["Operation", "Batch or fully automatic"],
          ["Cold store", "Down to −25 °C"],
          ["Control", "PLC and SCADA"],
        ]}
        photo={photos.htst}
        equipment={[
          { name: "Mix preparation", text: "150 to 5,000 LPH, automatic or semi-automatic.", img: [`${dir}MixPreparationSection.jpg`, 246, 242, "Ice cream mix preparation section"] },
          { name: "HTST pasteuriser", text: "Skid-mounted, 150 to 20,000 LPH.", href: "pasteurisers.html", img: photos.htst },
          { name: "Plate heat exchanger", text: "Inside the HTST pasteuriser.", href: "plateheat.html", img: [`${dir}PlateHeatExchanger.jpg`, 225, 222, "Plate heat exchanger with stainless-steel-clad frame"] },
          { name: "Homogeniser", text: "100 to 5,000 LPH.", img: [`${dir}Homoginizer.jpg`, 500, 500, "Homogeniser with pressure gauge and stainless-steel cabinet"] },
          { name: "Ageing tanks", text: "Laser-welded dimple jacket, for ice water or refrigerant.", href: "dimpleJacket.html", img: [`${dir}AgingTank.jpg`, 230, 269, "Jacketed ageing tank with agitator"] },
          { name: "Continuous freezer", text: "Adjustable for maximum overrun." },
          { name: "Filling", text: "Cup and cone fillers and stick lines, batch or automatic, with a fruit feeder." },
          { name: "Hardening room and cold store", text: "Built to order, down to −25 °C.", href: "RefrigerationEquipments.html" },
          { name: "CIP unit", text: "5,000 to 30,000 LPH a circuit, with automatic dosing.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Mix preparation", "150 to 5,000 LPH"],
          ["HTST pasteuriser", "150 to 20,000 LPH"],
          ["Homogeniser", "100 to 5,000 LPH"],
          ["Lines", "Batch from 150 L, fully automatic, or a mini unit on a skid"],
          ["Cold store", "Down to −25 °C"],
          ["Control", "PLC and HMI, or SCADA"],
          ["Softy machine", "SS 304, one or three flavours, R22 or R404A"],
        ]}
        also={[
          ["Liquid milk", "milkprocessing.html"],
          ["Flavoured milk", "FlavouredMilkProcessing.html"],
        ]}
        faq={[
          ["What capacity can the plant make?", "Mix preparation from 150 to 5,000 litres an hour, with pasteurizers from 150 to 20,000 LPH and homogenisers from 100 to 5,000 LPH."],
          ["Batch or automatic?", "Both: batch lines from 150 L, fully automatic lines, and mini units on a skid."],
          ["Can it make cups, cones and sticks?", "Yes. Cup and cone filling machines, and batch and automatic stick lines, with a fruit feeder."],
          ["How are the ageing tanks cooled?", "Through a laser-welded dimple jacket that circulates ice water or refrigerant."],
          ["How cold does the cold store go?", "It's built to order, down to −25 °C."],
          ["Do you make softy machines?", "Yes: in SS 304, single or three flavours, on R22 or R404A."],
          ["What do you need from me for a quote?", "How much mix a day, in litres; your products, cups, cones, sticks or bulk; and the site, with its building, space and utilities. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning an ice cream plant?",
          ask: "how much mix you make a day, your products (cups, cones, sticks or bulk) and your site",
          files: [
            ["Ice cream plant brochure", "downloads/Ice%20Cream%20Plant.pdf", "754 KB"],
            ["Softy ice cream machine", "downloads/Ice%20cream%20Softy.pdf", "390 KB"],
            ["Flavoured milk plants", "FlavouredMilkProcessing.html"],
          ],
        }}
        wa="to discuss an ice cream plant"
      />
    </Site>
  );
}
