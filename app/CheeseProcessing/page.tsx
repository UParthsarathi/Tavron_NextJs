import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

const dir = "assets/img/projects/cheese-processing/";

export default function Page() {
  return (
    <Site
      title="Cheese Plant Manufacturer | Cheese Vat, Mozzarella Line | Tavron Engineers"
      description="Processed cheese and mozzarella lines: HTST pasteurisation, cheese vats, vacuum cheese cookers, presses, cold store and whey processing."
      path="CheeseProcessing.html"
      image="assets/img/projects/cheese-processing/Cheese-VAT.jpg"
      active="menu_cheese"
      wa="to discuss a cheese plant"
    >
      <Plant
        crumb="Cheese"
        title="Cheese plants"
        intro="Processed cheese and mozzarella lines: pasteurisation, cheese vats, cheese cookers working under vacuum, presses and cold storage, with whey collection and processing."
        facts={[
          ["Lines", "Processed cheese, mozzarella"],
          ["Cheese cooker", "Works under vacuum"],
          ["Whey", "Powder, WPC, lactose"],
          ["Construction", "SS 304 / SS 316"],
        ]}
        photo={[`${dir}Cheese-VAT.jpg`, 500, 553, "Open cheese vat with cutting frame"]}
        equipment={[
          { name: "HTST pasteuriser", text: "50 to 30,000 LPH, manual or automatic.", href: "pasteurisers.html", img: photos.htst },
          { name: "Cheese vat", text: "With a cutting system and reduction gearbox.", img: [`${dir}Cheese-VAT.jpg`, 500, 553, "Open cheese vat with cutting frame"] },
          { name: "Press", text: "Pneumatic, single or multi-cylinder, with an adjustable stroke.", img: [`${dir}chees-press.jpg`, 500, 327, "Pneumatic cheese press"] },
          { name: "Cheese cooker", text: "Works under vacuum, PLC as an option. For processed cheese and mozzarella.", img: [`${dir}Cheese-Cooker.jpg`, 483, 517, "Cheese cooker with gearbox and motor"] },
          { name: "Cold store", text: "Keeps the product.", href: "RefrigerationEquipments.html", img: [`${dir}Cold-Store-Room.jpg`, 657, 491, "Cold store room"] },
          { name: "Whey collection tank", text: "Insulated, 2,000 to 10,000 L.", href: "tanks.html", img: [`${dir}WheyCollectionTank.jpg`, 420, 594, "Insulated whey collection tank"] },
          { name: "Whey processing", text: "Membrane filtration, falling film evaporator and spray dryer, for DM whey powder, WPC or lactose.", href: "whey.html", img: [`${dir}WheyProcessingLine.jpg`, 500, 345, "Whey processing line"] },
          { name: "CIP unit", text: "On PLC with SCADA.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Lines", "Processed cheese, mozzarella"],
          ["HTST pasteuriser", "50 to 30,000 LPH"],
          ["Cheese cooker", "Works under vacuum, PLC optional"],
          ["Whey tanks", "2,000 to 10,000 L, insulated"],
          ["Whey drying", "Spray dryer, 5 to 1,500 kg/hr water evaporation"],
          ["Whey products", "DM whey powder, WPC, lactose"],
          ["Construction", "SS 304 / SS 316"],
        ]}
        also={[
          ["Paneer", "PaneerProcessing.html"],
          ["Whey", "whey.html"],
          ["Liquid milk", "milkprocessing.html"],
        ]}
        faq={[
          ["Which cheeses can the plant make?", "We build processed cheese and mozzarella lines."],
          ["What does the cheese vat include?", "A hygienic design with a cutting system, a reputed-make reduction gearbox and motor, sensors and control valves. PLC control is optional."],
          ["What is the cheese cooker?", "A cooker that works under vacuum, with a reputed-make gearbox and motor, sensors and control valves. PLC control is optional."],
          ["What can I do with the whey?", "Collect it in insulated tanks of 2,000 to 10,000 L and take it on to DM whey powder, whey protein concentrate or lactose, through membrane filtration, evaporation and spray drying."],
          ["What pasteurizer sizes do you build?", "From 50 to 30,000 litres an hour, manual or automatic, skid-mounted or floor-mounted."],
          ["What do you need from me for a quote?", "How much milk a day, in litres; the cheese you make; and what you'd like to do with the whey. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning a cheese plant?",
          ask: "how much milk you handle a day, the cheese you make and what you'd like to do with the whey",
          files: [
            ["Cheese plant brochure", "downloads/Cheese%20Plant.pdf", "1.1 MB"],
            ["Whey processing plants", "whey.html"],
            ["Paneer plants", "PaneerProcessing.html"],
          ],
        }}
        wa="to discuss a cheese plant"
      />
    </Site>
  );
}
