import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

// From Tavron's Coconut Milk Processing Plant brochure (photos too) and the client list in
// downloads/TavronProfile.pdf. The brochure covers heating, storage, chilling, drying and CIP only:
// grating and extraction are not described, so they are left out until Tavron confirms them.

const dir = "assets/img/projects/coconut/";

export default function Page() {
  return (
    <Site
      title="Coconut Milk Processing Plant Manufacturer | Coconut Milk Powder | Tavron Engineers"
      description="Coconut milk and coconut milk powder lines: tubular pasteurisers from 250 LPH, insulated tanks, Freon ice banks, spray dryers from 5 to 1,500 kg/hr and CIP, by Tavron Engineers, Chennai."
      path="coconutmilk.html"
      image={`${dir}tubular-pasteuriser.jpg`}
      active="menu_coconut"
      wa="to discuss a coconut milk plant"
    >
      <Plant
        crumb="Coconut milk"
        title="Coconut milk plants"
        intro="Heating, storage, chilling and spray drying for coconut milk and coconut milk powder, with CIP. We design, build and commission the line."
        photo={[`${dir}tubular-pasteuriser.jpg`, 1280, 720, "Skid-mounted tubular pasteuriser"]}
        facts={[
          ["Pasteurisation", "Tubular, from 250 LPH"],
          ["Chilling", "Freon ice bank, 1,000 to 20,000 LPD"],
          ["Powder", "Spray dryer, 5 to 1,500 kg/hr"],
          ["Construction", "SS 304 / SS 316"],
        ]}
        equipment={[
          { name: "Process tanks", text: "SS 304 / SS 316, PUF insulated, 2,000 to 10,000 L, with a geared agitator, temperature transmitter and a spray ball for CIP.", href: "tanks.html", img: photos.tank },
          { name: "Tubular pasteuriser", text: "From 250 LPH, on a skid with automatic steam control, PID or PLC.", href: "tubularheat.html", img: [`${dir}tubular-pasteuriser.jpg`, 1280, 720, "Skid-mounted tubular pasteuriser"] },
          { name: "Ice bank", text: "Freon (R22, R404A or another), scroll or reciprocating compressors, for 1,000 to 20,000 LPD. PLC optional.", href: "RefrigerationEquipments.html", img: [`${dir}ice-bank.jpg`, 1024, 740, "Freon ice bank with condensing units"] },
          { name: "Spray dryer", text: "For coconut milk powder: 5 to 1,500 kg/hr water evaporation, rotary atomiser, nozzle or two-fluid, with a vibro fluid bed as a second stage.", href: "spraydryerplant.html", img: [`${dir}spray-dryer-plant.jpg`, 1255, 965, "Rendering of a spray dryer plant on a steel structure"] },
          { name: "CIP unit", text: "Automatic or semi-automatic, single to multi-circuit, SS 316, PLC with SCADA, skid mounted.", href: "cipsystem.html", img: [`${dir}cip-skid.jpg`, 730, 441, "Skid-mounted CIP system"] },
        ]}
        specs={[
          ["Pasteuriser", "Tubular, from 250 LPH, automatic steam control, PID or PLC"],
          ["Tanks", "2,000, 3,000, 5,000 or 10,000 L, PUF insulated"],
          ["Ice bank", "Freon, 1,000 to 20,000 LPD, MS or SS"],
          ["Spray dryer", "5 to 1,500 kg/hr water evaporation; two or three drying stages"],
          ["Drying air", "Steam, direct or indirect oil-fired, thermic fluid"],
          ["CIP", "Automatic or semi-automatic, PLC with SCADA"],
          ["Construction", "SS 304 / SS 316"],
        ]}
        projects={[
          ["Renuka Agri Foods PLC, Sri Lanka", "Skid-mounted hot water generator"],
          ["Nara Coco Land, Sri Lanka", "Pasteuriser"],
          ["Apex Coco and Solar Energy, India", "Plate heat exchanger"],
        ]}
        also={[
          ["Spray drying", "spraydryerplant.html"],
          ["Beverages", "beverage.html"],
          ["Fruit and juice", "fruitjuice.html"],
        ]}
        dairies={false}
        faq={[
          ["Can you make coconut milk powder?", "Yes. A spray dryer of 5 to 1,500 kg/hr water evaporation dries the coconut milk, with a vibro fluid bed as a second stage."],
          ["How is the coconut milk heated?", "On a tubular pasteuriser from 250 LPH, on a skid with automatic steam control and PID or PLC control."],
          ["Have you worked with coconut processors?", "Yes, in Sri Lanka and India: a skid-mounted hot water generator for Renuka Agri Foods, a pasteuriser for Nara Coco Land, and a plate heat exchanger for Apex Coco and Solar Energy."],
          ["What do you need from me for a quote?", "Your product (coconut milk, cream or powder), how much you want to make a day, and your site. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning a coconut milk plant?",
          ask: "your product, how much you make a day and your site",
          files: [
            ["Coconut milk plant brochure", "downloads/Coconut%20Milk%20Plant.pdf", "840 KB"],
            ["Spray dryer plants", "spraydryerplant.html"],
          ],
        }}
        wa="to discuss a coconut milk plant"
      />
    </Site>
  );
}
