import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

// From Tavron's Beverage Equipment brochure (photos too) and the company profile: the breweries
// and CIP entries under turnkey projects, and the client list.

const dir = "assets/img/projects/beverage/";

export default function Page() {
  return (
    <Site
      title="Beverage and Brewery Equipment Manufacturer | Juice, Soft Drinks, Beer | Tavron Engineers"
      description="Beverage plant equipment for juice, soft drink and brewery plants: pasteurisers, wort and beer heat exchangers, fermenters, lager vessels, tanks, pumps, glycol and ammonia cooling and CIP, by Tavron Engineers, Chennai."
      path="beverage.html"
      image={`${dir}phe-pasteuriser.jpg`}
      active="menu_beverage"
      wa="to discuss a beverage plant"
    >
      <Plant
        crumb="Beverages"
        title="Beverage plants"
        intro="Equipment for juice, soft drink and brewery plants: pasteurisers, wort and beer heat exchangers, brewery vessels, tanks, pumps, glycol and ammonia cooling, and CIP."
        photo={[`${dir}phe-pasteuriser.jpg`, 994, 643, "Plate heat exchanger pasteuriser with control panel"]}
        facts={[
          ["Pasteurisation", "Tubular or plate"],
          ["Pumps", "500 to 1,00,000 LPH"],
          ["Cooling", "Glycol or ammonia"],
          ["Cleaning", "CIP, PLC with SCADA"],
        ]}
        equipment={[
          { name: "Mash kettle and vats", text: "For the brewhouse." },
          { name: "Wort and beer heat exchanger", text: "Plate heat exchanger: SS 304 / SS 316 plates, glue-free NBR or EPDM gaskets, CIP cleanable.", href: "plateheat.html", img: [`${dir}plate-heat-exchangers.jpg`, 578, 509, "Plate heat exchangers"] },
          { name: "Fermenters, lager vessels and yeast kettle", text: "Brewery vessels in stainless steel." },
          { name: "Pasteuriser", text: "Tubular from 250 LPH, or a plate heat exchanger system, on a skid with automatic steam control, PID or PLC.", href: "pasteurisers.html", img: [`${dir}tubular-pasteuriser.jpg`, 734, 967, "Tubular pasteuriser"] },
          { name: "Process and storage tanks", text: "SS 304 / SS 316, PUF insulated, 2,000 to 10,000 L, geared agitator, spray ball for CIP, level and temperature transmitters.", href: "tanks.html", img: [`${dir}tanks.jpg`, 617, 759, "Stainless-steel process tanks"] },
          { name: "Pumps", text: "SS 304 / SS 316, 500 to 1,00,000 LPH, head up to 60 m. Work under vacuum; open impeller for pulps.", href: "pumps.html", img: photos.pumps },
          { name: "Glycol chilling system", text: "Chilled glycol for process cooling.", href: "RefrigerationEquipments.html", img: [`${dir}glycol-chilling.jpg`, 717, 667, "Glycol chilling system"] },
          { name: "Ammonia compressors", text: "Reciprocating, with loading and unloading devices, designed for part load.", href: "RefrigerationEquipments.html", img: [`${dir}nh3-compressor.jpg`, 623, 467, "Ammonia compressor"] },
          { name: "CIP unit", text: "For beverage and brewery washing: automatic or semi-automatic, single to multi-circuit, SS 316, PLC with SCADA, skid mounted.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Applications", "Juice, soft drinks, breweries"],
          ["Pasteuriser", "Tubular from 250 LPH, or plate heat exchanger"],
          ["Heat exchanger plates", "SS 304 / SS 316, NBR or EPDM gaskets"],
          ["Brewery vessels", "Mash kettle, fermenters, lager vessels, yeast kettle, vats"],
          ["Tanks", "2,000 to 10,000 L, PUF insulated"],
          ["Pumps", "500 to 1,00,000 LPH, head up to 60 m"],
          ["Cooling", "Glycol chilling, or ammonia refrigeration"],
          ["CIP", "Automatic or semi-automatic, PLC with SCADA"],
        ]}
        projects={[
          ["Sri Gangajala Beverages", "Juice plant"],
        ]}
        also={[
          ["Fruit and juice", "fruitjuice.html"],
          ["Coconut milk", "coconutmilk.html"],
          ["Flavoured milk", "FlavouredMilkProcessing.html"],
        ]}
        dairies={false}
        faq={[
          ["Do you supply brewery equipment?", "Yes: plate heat exchangers for wort and beer, fermenters, lager vessels, mash and yeast kettles, vats, pumps, and CIP for brewery washing."],
          ["How are beverages pasteurised?", "On a tubular pasteuriser from 250 LPH, or a plate heat exchanger system, on a skid with automatic steam control."],
          ["How is the cooling done?", "With a glycol chilling system, or ammonia refrigeration with reciprocating compressors."],
          ["What do you need from me for a quote?", "Your product, how much you want to make an hour or a day, and your site. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning a beverage plant?",
          ask: "your product, how much you make and your site",
          files: [
            ["Beverage equipment brochure", "downloads/Beverage%20Eqipments.pdf", "1.2 MB"],
            ["Fruit and juice plants", "fruitjuice.html"],
          ],
        }}
        wa="to discuss a beverage plant"
      />
    </Site>
  );
}
