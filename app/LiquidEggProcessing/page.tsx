import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title="Liquid Egg Processing Plant Manufacturer | Tavron Engineers"
      description="Liquid egg lines with tubular pasteurisation from 250 LPH, insulated tanks, CIP, Freon ice bank (1,000 to 20,000 LPD) and spray drying."
      path="LiquidEggProcessing.html"
      image="assets/img/projects/LiquidEggProcessing/TubularPasteuriser.jpg"
      wa="to discuss a liquid egg plant"
    >
      <Plant
        crumb="Liquid egg"
        title="Liquid egg plants"
        intro="From egg liquid to chilled liquid egg or powder: insulated tanks, tubular pasteurisation from 250 LPH, ice water for 1,000 to 20,000 LPD, spray drying and CIP."
        facts={[
          ["Pasteurisation", "Tubular, from 250 LPH"],
          ["Ice water", "1,000 to 20,000 LPD"],
          ["Drying", "5 to 1,500 kg/hr"],
          ["Construction", "SS 304 / SS 316"],
        ]}
        photo={["assets/img/projects/LiquidEggProcessing/TubularPasteuriser.jpg", 600, 337, "Tubular pasteurizer for liquid egg"]}
        equipment={[
          { name: "Process tanks", text: "Insulated, 2,000 to 10,000 L.", href: "tanks.html", img: photos.tank },
          { name: "Tubular pasteuriser", text: "From 250 LPH, on a skid with automatic steam control.", href: "tubularheat.html", img: ["assets/img/projects/LiquidEggProcessing/TubularPasteuriser.jpg", 600, 337, "Tubular pasteurizer for liquid egg"] },
          { name: "Ice bank", text: "Freon, for 1,000 to 20,000 litres a day.", href: "RefrigerationEquipments.html", img: ["assets/img/projects/LiquidEggProcessing/IBT.jpg", 500, 361, "Freon ice bank tank with condensing units"] },
          { name: "Spray dryer", text: "For egg powder, 5 to 1,500 kg/hr water evaporation.", href: "spray.html", img: photos.spray },
          { name: "CIP unit", text: "On PLC with SCADA.", href: "cipsystem.html", img: photos.cip },
        ]}
        specs={[
          ["Pasteurisation", "Tubular, from 250 LPH"],
          ["Process tanks", "2,000 to 10,000 L, insulated"],
          ["Ice water", "Freon ice bank, 1,000 to 20,000 LPD"],
          ["Egg powder", "Spray dryer, 5 to 1,500 kg/hr water evaporation"],
          ["Construction", "SS 304 / SS 316"],
        ]}
        faq={[
          ["What capacity do you build?", "Tubular pasteurisers from 250 litres an hour, with ice water for 1,000 to 20,000 litres of egg liquid a day."],
          ["How is pasteurisation controlled?", "Automatic steam control, on PID or PLC, with the whole pasteuriser assembled on a skid."],
          ["Can I make egg powder as well?", "Yes. A spray dryer from 5 to 1,500 kg/hr water evaporation turns the egg liquid into powder."],
          ["How is the egg liquid kept cold?", "A Freon ice bank (R22, R404A or another Freon) with scroll or reciprocating compressors supplies ice water. PLC controls are optional."],
          ["What are the tanks like?", "SS 304 / SS 316, PUF insulated, from 2,000 to 10,000 L, with a rotary spray ball for CIP."],
          ["What do you need from me for a quote?", "How much egg liquid a day, in litres; liquid egg, egg powder or both; and the site, with its building, space and utilities. We come back with a scheme and a budget."],
        ]}
        dairies={false}
        close={{
          title: "Planning a liquid egg plant?",
          ask: "how much egg liquid you handle a day, whether you want liquid egg, egg powder or both, and your site",
          files: [
            ["Liquid egg plant brochure", "downloads/Egg%20Liquid.pdf", "769 KB"],
            ["Tubular heat exchangers", "tubularheat.html"],
            ["Food & beverage equipment", "food-beverages.html"],
          ],
        }}
        wa="to discuss a liquid egg plant"
      />
    </Site>
  );
}
