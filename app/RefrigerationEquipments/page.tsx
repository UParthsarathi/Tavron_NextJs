import { Product } from "@/components/Product";
import type { Item } from "@/components/ModelPicker";
import { Site } from "@/components/Site";

const dir = "assets/img/projects/Ref_Equi/";

const parts: [string, string, string, string, number][] = [
  ["Compressors", "A series of reciprocating compressors with loading and unloading devices, designed for partial loading.", "NH3Compressor.jpg", "Ammonia reciprocating compressor", 375],
  ["Receivers", "Hydro-tested to the required pressure and built to various codes, in IS 2062 or IS 515 steel.", "SeriesOfNH3Reciever.jpg", "Horizontal ammonia receivers", 478],
  ["Plate condenser", "Designed in software for a good condensing temperature, with a low hold-up volume. Cleanable in place on the cooling water side.", "PlateNH3Condensor.jpg", "Plate-type ammonia condenser", 375],
  ["Intercooler", "A common intercooler for easy handling, with a sub-cooler on request.", "Intercooler.jpg", "Ammonia intercooler with insulated piping", 375],
  ["IBT accumulator", "Regulates refrigerant flow to the ice bank coils, with process controls to monitor the system.", "IBTAccumulator.jpg", "IBT accumulator with insulated piping", 321],
  ["Plate evaporator", "Low hold-up volume and approach temperature, for brine, glycol and water cooling. SS 316 or titanium plates, CR or HNBR gaskets.", "PlateHeatExchangersEvaporator.jpg", "Plate heat exchanger evaporator with refrigerant piping", 375],
  ["LP receiver", "Sized to the load factor and designed to avoid liquid carry-over.", "LPReciever.jpg", "Low-pressure receiver with insulated piping", 375],
  ["Liquid pumps", "Hermetic or open refrigerant pumps for even distribution, working at low NPSH.", "HermeticLiquidPump.jpg", "Hermetic liquid refrigerant pumps", 375],
];

const items: Item[] = parts.map(([name, text, f, alt, h]) => ({ tab: name, name, text, img: [`${dir}${f}`, 500, h, alt] }));

export default function Page() {
  return (
    <Site
      title={"Ammonia & Freon Ice Water Systems for Dairy | Tavron Engineers"}
      description="Ammonia (NH3) and Freon ice water systems for dairy and food plants: compressors, condensers, receivers, ice building tanks and plate evaporators."
      ogType="product"
      path="RefrigerationEquipments.html"
      image={`${dir}CompressorSection.jpg`}
      active="menu_refrigeration"
      wa="to discuss a refrigeration system"
    >
      <Product
        name="Refrigeration systems"
        category="Industrial refrigeration system"
        intro="Ammonia and Freon ice water systems that keep a dairy or food plant cold all day. Ammonia for 10,000 to 5,00,000 litres of milk a day, Freon for 1,000 to 20,000."
        photo={[`${dir}CompressorSection.jpg`, 500, 375, "Ammonia compressor section with motors and piping"]}
        facts={[["Ammonia ice bank", "10,000 to 5,00,000 LPD"], ["Freon ice bank", "1,000 to 20,000 LPD"], ["Refrigerants", "NH3, R22, R404A"], ["Chilling", "Up to 300 TR"]]}
        range={{ title: "The ammonia plant, part by part", label: "Part", items }}
        stories={[
          {
            title: "How an ice bank works",
            img: [`${dir}IceBuildingTanks.jpg`, 290, 322, "Ice building tank"],
            text: [
              "A dairy needs cold to chill milk as it arrives, to cool it after pasteurising and to keep products in storage. In an ice bank, refrigerant boils inside coils in a tank of water and builds ice on them during quiet hours; when milk arrives, the stored ice chills the water quickly, so the compressors need not be sized for the peak.",
              "The coils are designed in CAD, galvanised or painted, and the tank is insulated for minimum heat loss, in a steel structure or civil construction. Atmospheric pipe condensers are simple to maintain, and plate condensers and evaporators keep the refrigerant charge low.",
            ],
          },
          {
            title: "Freon systems for smaller plants",
            img: [`${dir}FreonChillingUnit.jpg`, 500, 361, "Freon chilling unit with condensing units on an insulated tank"],
            text: [
              "Freon ice bank systems serve 1,000 to 20,000 litres of milk a day, with R22, R404A or another refrigerant on request. Compressors are scroll or reciprocating, hermetic, semi-hermetic or open, and tanks are mild steel or stainless steel.",
              "Freon chilling units give compact cooling for any chilling duty, from 0.5 to 10 TR with brazed heat exchangers. For cooling milk at the farm or collection centre, see our bulk milk coolers.",
            ],
          },
          {
            title: "Chillers, glycol, cold rooms and controls",
            text: [
              "Falling film chillers give continuous, even milk cooling on ammonia or Freon. Glycol systems circulate chilled glycol from insulated buffer tanks through plate heat exchangers for process cooling and fermentation. We also build positive and negative temperature cold rooms with PUF panels and automatic defrost, and ice cream hardening chambers.",
              "PLC and SCADA control can run the compressors, chillers, glycol and cold rooms together, with alarms, data logging and energy monitoring. Tell us your milk volume, your largest arrival at once and your other cold users, and we will size the plant.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
        ]}
        specs={[
          ["Ammonia ice bank capacity", "10,000 to 5,00,000 LPD of milk; larger on request"],
          ["Ammonia compressors", "Reciprocating and screw; single stage for medium and double stage for low-temperature duty"],
          ["Condensers", "Atmospheric, shell and tube, plate or evaporative"],
          ["Ammonia chilling", "Up to 300 TR, with direct expansion plate exchangers"],
          ["Freon ice bank capacity", "1,000 to 20,000 LPD"],
          ["Freon refrigerants", "R22, R404A, others on request"],
          ["Freon compressors", "Scroll or reciprocating; hermetic, semi-hermetic or open"],
          ["Freon chilling", "0.5 to 10 TR with brazed heat exchangers"],
          ["Options", "Return water chiller, falling film chiller, glycol system"],
          ["Control", "PLC and SCADA"],
        ]}
        faq={[
          ["Ammonia or Freon: which should I choose?", "By size: ammonia ice bank systems for 10,000 to 5,00,000 litres of milk a day, Freon for 1,000 to 20,000."],
          ["What is an ice bank?", "A tank of water where ice is built on refrigerant coils during quiet hours. The stored ice chills water quickly when milk arrives."],
          ["Do you build cold rooms?", "Yes, positive and negative temperature cold rooms and freezing rooms, and ice cream hardening chambers."],
        ]}
        files={[
          ["Refrigeration", "downloads/Refrigeration.pdf", "891 KB"],
          ["Tube ice plant", "downloads/TubeIcePlant.pdf", "335 KB"],
          ["Falling film chiller", "downloads/Falling%20Film%20Chiller.pdf", "431 KB"],
        ]}
        related={[
          ["Bulk milk coolers", "bulkCoolers.html"],
          ["Dimple jacket tanks and chillers", "dimpleJacket.html"],
          ["Automation", "automation.html"],
        ]}
      />
    </Site>
  );
}
