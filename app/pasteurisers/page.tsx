import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title="HTST Pasteurizer Manufacturer in Chennai, India | Tavron Engineers"
      description="HTST pasteurizers for milk, juice and other liquids, 50 to 30,000 LPH. Plate heat exchanger, balance tank, pumps, holding tube and controls on one skid."
      ogType="product"
      path="pasteurisers.html"
      image="assets/img/projects/MilkProcessing/milkpro7b.jpg"
      active="menu_pasteurisers"
      wa="a quotation for an HTST pasteurizer"
    >
      <Product
        name="HTST pasteurizers"
        category="HTST pasteurizer"
        intro="High Temperature Short Time pasteurizers for milk, juice and other liquids, from 50 to 30,000 LPH. Plate heat exchanger, balance tank, pumps, holding tube and controls on one skid."
        photo={["assets/img/projects/MilkProcessing/milkpro7b.jpg", 700, 525, "Skid-mounted HTST milk pasteurizer with plate heat exchanger and control panel"]}
        facts={[["Capacity", "50 to 30,000 LPH"], ["Heat and hold", "At least 74 °C for 20 s"], ["Heat recovery", "Full regeneration"], ["Mounting", "Skid or floor"]]}
        stories={[
          {
            title: "How HTST works",
            img: ["assets/img/pasteurisers/pasteuriser_phe.jpg", 911, 461, "Flow diagram of an HTST pasteurizer with plate heat exchanger sections, balance tank and holding tube"],
            text: [
              "Product flows from the balance tank through a plate heat exchanger, with the product on one side of the stainless-steel plates and the heating medium on the other. It is raised to at least 74 °C, held there in the holding tube for at least 20 seconds, then cooled rapidly.",
              "The process is continuous, so packing can start as soon as pasteurisation does. The hot pasteurised product warms the cold incoming product on its way out. This full regeneration cuts the heating and cooling the plant has to supply.",
            ],
          },
          {
            title: "Sized to your filling line",
            text: [
              "Match the pasteurizer to the hourly flow your filling or packing line takes, not only to the daily volume, because the two run together. Milk, flavoured milk and juice need different temperatures and holding times, and we set the heating, holding tube and controls for your product.",
              "The heating section needs hot water or steam and the cooling section chilled water or another cold medium, so tell us what you have on site. Manual operation keeps the system simple; automatic control holds the temperatures for you and suits larger lines.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
          {
            title: "Cleaning and checks",
            text: [
              "The whole unit is cleaned in place at the end of every run. Deposits build up in the hottest section first.",
              "Check the temperature indicators against a reference thermometer at regular intervals, because the process depends on the product reaching and holding its temperature. The plate gaskets are the parts that wear: inspect them when the pack is opened and replace any that are cracked or hard.",
            ],
          },
        ]}
        specs={[
          ["Capacity", "50 to 30,000 LPH"],
          ["Products", "Milk, flavoured milk, juice and other liquids"],
          ["Process", "At least 74 °C, held at least 20 seconds, then cooled rapidly"],
          ["Heat recovery", "Full regeneration"],
          ["Heat exchanger", "Plate type, SS 304 or SS 316 plates"],
          ["Gaskets", "Glue-free NBR or EPDM"],
          ["Unit", "Balance tank, pumps, holding tube, valves, piping and controls"],
          ["Mounting", "Skid-mounted or floor-mounted"],
          ["Control", "Manual or automatic"],
          ["Cleaning", "CIP"],
        ]}
        faq={[
          ["What does HTST mean?", "High Temperature Short Time: the product is heated to at least 74 °C, held there for at least 20 seconds in a holding tube, then cooled rapidly."],
          ["Can the same pasteurizer handle juice?", "Yes. We build HTST pasteurizers for milk, juice and other liquids, with the temperatures and holding time set for the product."],
          ["Do you make batch pasteurizers too?", "Yes. See the batch pasteurizer brochure under Downloads."],
          ["What do you need from me for a quotation?", "The product, the flow rate in LPH and hours a day, the final product temperature, and the heating and cooling media you have on site."],
        ]}
        files={[
          ["Milk and juice pasteurizers", "downloads/Pasteurizers%20.pdf", "555 KB"],
          ["Juice pasteurizer", "downloads/JUICE-PASTEURIZER.pdf", "369 KB"],
          ["Batch pasteurizer", "downloads/BatchPasteurizer.pdf", "284 KB"],
        ]}
        related={[
          ["Plate heat exchangers", "plateheat.html"],
          ["Liquid milk processing plant", "milkprocessing.html"],
          ["CIP systems", "cipsystem.html"],
        ]}
      />
    </Site>
  );
}
