import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

const dir = "assets/img/Sterlizer/";

export default function Page() {
  return (
    <Site
      title={"Bottle Sterilizer & Retort Manufacturer in Chennai, India | Tavron Engineers"}
      description="Steam and water spray bottle sterilizers for 600 to 3,000 bottles, for sterilising shelf-stable foods and pasteurising chilled foods in any container."
      ogType="product"
      path="bsterilizer.html"
      image={`${dir}BOTTLE-STERILIZER.jpg`}
      wa="a quotation for a bottle sterilizer"
    >
      <Product
        name="Bottle sterilizers"
        category="Retort sterilizer"
        intro="Steam and water spray retorts for 600 to 3,000 bottles a batch. They sterilise and cool shelf-stable foods, and pasteurise and chill refrigerated foods, in bottles, cans, pouches and trays."
        photo={[`${dir}BOTTLE-STERILIZER.jpg`, 337, 289, "Horizontal bottle sterilizers with quick-opening doors"]}
        facts={[["Batch", "600 to 3,000 bottles"], ["Process", "Steam and water spray"], ["Models", "Static, oscillating, rotary"], ["Control", "PLC and HMI"]]}
        stories={[
          {
            title: "Steam and water spray",
            img: [`${dir}Highlights.jpg`, 504, 328, "Diagram of the steam and water spray sterilizer: spray headers, chamber, circulation pump and heat exchanger"],
            text: [
              "Steam and air are mixed with superheated water, which a pump circulates at high speed through spreaders above and on each side of the load. The sprays make a turbulent atmosphere in the chamber, so heat reaches every package evenly and each cycle runs the same way.",
              "When sterilisation is done, the water passes through a heat exchanger where cold water from a cooling tower or chiller brings the retort and the packages down evenly. A small volume of process water is filtered and recirculated, and can stay in the vessel between cycles.",
            ],
          },
          {
            title: "Any container, kept intact",
            img: [`${dir}Features.jpg`, 424, 198, "Line drawings of containers: bottles, cans, cups, trays and pouches"],
            text: [
              "The retort takes cans, bottles, bowls, pouches and trays, in metal, glass, foil, plastic film or paperboard. Retort pressure is held by air injection and venting through heating and cooling, to protect the container.",
              "Moving the load helps heat reach the centre of thicker products, so retorts come static, oscillating or rotary. Static suits thin liquids and containers that must not move.",
            ],
          },
          {
            title: "Choosing a size",
            text: [
              "Sterilizers hold 600, 1,200, 1,800, 2,400 or 3,000 bottles. Match the batch to your filling rate and the number of cycles you can run in a shift. Tell us the product, the container, how many you fill per batch, and the steam and cooling water on site.",
              "The chamber is SS 304 or SS 316 with a quick-opening door and loading rails, designed to pressure vessel and machine safety rules. Check the safety temperature transmitters at regular intervals and keep the spray nozzles and water filter clean.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
        ]}
        specs={[
          ["Capacity", "600, 1,200, 1,800, 2,400 or 3,000 bottles a batch"],
          ["Process", "Steam and water spray, pressurised hot water"],
          ["Duty", "Sterilise and cool shelf-stable foods; pasteurise and chill refrigerated foods"],
          ["Containers", "Cans, bottles, bowls, pouches and trays"],
          ["Material", "SS 304 or SS 316"],
          ["Models", "Static, oscillating or rotary"],
          ["Safety", "Designed to pressure vessel and machine safety regulations"],
          ["Control", "PLC and HMI; high-accuracy safety temperature transmitters"],
          ["Water recirculation", "Flow-meter control"],
          ["Steam", "PID control valves"],
          ["Level", "Level control"],
        ]}
        faq={[
          ["Can it handle pouches and trays?", "Yes: cans, bottles, bowls, pouches and trays of metal, glass, foil, plastic film or paperboard."],
          ["Can it pasteurise as well as sterilise?", "Yes. It sterilises and cools shelf-stable foods, and pasteurises and chills refrigerated foods."],
          ["How is the container protected?", "Retort pressure is controlled by air injection and venting throughout the cycle."],
        ]}
        files={[
          ["Sterilizer", "downloads/Sterlizer.pdf", "463 KB"],
          ["Aseptic processing", "downloads/ASEPTIC-PROCESSING.pdf", "659 KB"],
        ]}
        related={[
          ["Flavoured milk plant", "FlavouredMilkProcessing.html"],
          ["HTST pasteurizers", "pasteurisers.html"],
          ["Automation", "automation.html"],
        ]}
      />
    </Site>
  );
}
