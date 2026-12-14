import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "FREON FALLING FILM CHILLER 2026.docx" (features and uses), their
// Falling Film Chiller brochure (laser-welded SS 304 / SS 316, ammonia or Freon, 10 to 1,000 kW,
// distribution that wets every plate, PLC), and the Refrigeration brochure and page (Freon systems
// for 1,000 to 20,000 LPD; scroll or reciprocating, hermetic, semi-hermetic or open compressors).
// Photos are from those brochures. Ice water close to 0 °C for cooling food to 3–4 °C: International
// Institute of Refrigeration (Fridoc abstracts on falling film chillers). Refrigerant rules: India's
// HCFC phase-out (MoEFCC Ozone Cell, PIB), the Kigali Amendment (UNEP; India freezes HFCs in 2028
// and cuts 85% by 2047). GWP over 100 years: R404A 3,922, R134a 1,430. The flow table is
// Q = m × 4.19 kJ/kg·°C × rise, 1 TR = 3.517 kW.
// {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/refrigeration/";

export default function Page() {
  return (
    <Site
      title="Freon Falling Film Chiller Manufacturer in Chennai, India | Tavron Engineers"
      description="Freon falling film chillers that make ice water close to 0 °C for milk and food cooling, 10 to 1,000 kW, laser-welded SS 304 or SS 316 plates. How much water flow each size serves."
      ogType="product"
      path="freon-falling-film-chiller.html"
      image={`${dir}falling-film-chiller-front.jpg`}
      active="menu_freonChiller"
      wa="a quotation for a Freon falling film chiller"
    >
      <Product
        name="Freon falling film chiller"
        title="Freon falling film chillers"
        category="Falling film chiller"
        intro="Chillers that make ice water close to 0 °C by running water as a thin film over laser-welded stainless-steel plates, with Freon boiling inside. For milk chilling, reception and process cooling, from 10 to 1,000 kW."
        photo={[`${dir}falling-film-chiller-front.jpg`, 481, 597, "Falling film chiller with inspection windows over the plate section and the ice water tank below"]}
        facts={[["Capacity", "10 to 1,000 kW"], ["Plates", "Laser-welded SS 304 or SS 316"], ["Ice water", "Close to 0 °C"], ["Control", "PLC"]]}
        range={{
          title: "How much water each size serves",
          lead: "A chiller's duty is the heat it takes out of the water. How much water that serves depends on how much warmer the water comes back from the plant than it left the chiller.",
          table: {
            head: ["Chiller duty", "In TR", "Water flow at a 5 °C rise", "At a 10 °C rise"],
            rows: [
              ["10 kW", "2.8 TR", "1.7 m³/h", "0.9 m³/h"],
              ["50 kW", "14 TR", "8.6 m³/h", "4.3 m³/h"],
              ["100 kW", "28 TR", "17 m³/h", "8.6 m³/h"],
              ["250 kW", "71 TR", "43 m³/h", "21 m³/h"],
              ["500 kW", "142 TR", "86 m³/h", "43 m³/h"],
              ["1,000 kW", "284 TR", "172 m³/h", "86 m³/h"],
            ],
          },
          note: "For water: heat = flow × 4.19 kJ/kg·°C × temperature rise; 1 TR = 3.517 kW. {{Largest Freon falling film chiller you build}}",
        }}
        stories={[
          {
            title: "How a falling film chiller works",
            img: [`${dir}falling-film-chiller-top.jpg`, 546, 591, "Falling film chiller from above: distribution trays over the plate section and the ice water tank with its outlets"],
            text: [
              "Water returning from the plant is spread over the top of vertical, laser-welded stainless-steel plates and runs down both faces as a thin film, while the refrigerant boils inside the plates. The chilled water falls into the tank below and is pumped back to the plant. Our distribution keeps every plate wetted, so the whole surface does its work.",
              "Because the water runs open over the plates instead of through closed channels, it can be chilled close to 0 °C. That is the ice water most food plants need to bring their products down to 3–4 °C (International Institute of Refrigeration). {{Lowest ice water temperature your chillers deliver}}",
            ],
          },
          {
            title: "Freon for smaller plants",
            img: ["assets/img/projects/Ref_Equi/FreonChillingUnit.jpg", 500, 361, "Freon chilling unit with condensing units on an insulated tank"],
            text: [
              "Our Freon ice water systems serve plants handling about 1,000 to 20,000 litres of milk a day; for 10,000 to 5,00,000 litres we build ammonia systems. We build Freon systems with scroll or reciprocating compressors, hermetic, semi-hermetic or open, and size the chiller to the plant's cooling load.",
              "In a dairy the ice water chills milk at reception and after pasteurising, usually through a plate heat exchanger, and cools process tanks and products. The chiller runs continuously on automatic temperature control, and with PLC control every temperature is recorded.",
            ],
          },
          {
            title: "Choosing the refrigerant",
            text: [
              "Freon is a family of refrigerants, and the choice decides how long the gas will be easy to buy. India's HCFC phase-out plan ended the use of R22 in making new refrigeration and air-conditioning equipment by the end of 2024, and phases HCFCs out completely by 2030 (Ministry of Environment, Ozone Cell).",
              "HFCs such as R404A and R134a do not harm the ozone layer but are strong greenhouse gases, with global warming potentials of 3,922 and 1,430 against 0 for ammonia. Under the Kigali Amendment, India freezes its HFC use in 2028 and cuts it by 85% by 2047. For a large plant that will run for decades, compare an ammonia chiller. {{Freon refrigerants you offer now}}",
            ],
          },
        ]}
        specs={[
          ["Capacity", "10 to 1,000 kW"],
          ["Plates", "Laser-welded pillow plates in SS 304 or SS 316"],
          ["Water distribution", "Designed to wet every plate"],
          ["Refrigerant", "{{Freon refrigerants you offer now}}"],
          ["Compressors", "Scroll or reciprocating; hermetic, semi-hermetic or open"],
          ["Ice water temperature", "{{Lowest ice water temperature your chillers deliver}}"],
          ["Control", "Automatic temperature control; PLC with data logging"],
          ["Cleaning", "{{How the plates and tank are cleaned}}"],
          ["Uses", "Dairy and milk processing plants, milk reception and chilling centres, bulk milk cooling, food and beverage, liquid food processing"],
        ]}
        faq={[
          ["What is a falling film chiller?", "A chiller where water runs as a thin film down the outside of refrigerated plates and collects in a tank below. Because the water is not in closed channels, it can be chilled close to 0 °C."],
          ["How much water does a 100 kW chiller serve?", "About 17 m³/h if the water comes back 5 °C warmer, or 8.6 m³/h if it comes back 10 °C warmer. 100 kW is about 28 TR."],
          ["Freon or ammonia?", "Mostly by size. Our Freon ice water systems serve plants of about 1,000 to 20,000 litres of milk a day, and our ammonia systems 10,000 to 5,00,000 litres. Ammonia has no global warming effect, but it is toxic, so it needs steel piping and gas detection."],
          ["Can a new chiller use R22?", "R22 is an HCFC. India's phase-out plan ended its use in making new refrigeration and air-conditioning equipment by the end of 2024, and phases HCFCs out completely by 2030, so a new chiller should use another refrigerant."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[
          ["Falling film chiller", "downloads/Falling%20Film%20Chiller.pdf", "431 KB"],
          ["Refrigeration equipment", "downloads/Refrigeration.pdf", "891 KB"],
        ]}
        related={[
          ["Ammonia falling film chillers", "ammonia-falling-film-chiller.html"],
          ["Refrigeration systems", "RefrigerationEquipments.html"],
          ["Refrigeration automation", "refrigeration-automation.html"],
          ["Plate heat exchangers", "plateheat.html"],
        ]}
      />
    </Site>
  );
}
