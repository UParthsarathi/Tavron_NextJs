import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "AMMONIA FALLING FILM CHILLER 2026.docx" (features and uses), their
// Falling Film Chiller brochure (laser-welded SS 304 / SS 316, ammonia or Freon, 10 to 1,000 kW,
// distribution that wets every plate, PLC), and the Refrigeration brochure and page (ammonia systems
// for 10,000 to 5,00,000 LPD; compressors with loading and unloading, receivers in IS 2062 / IS 515,
// plate and atmospheric condensers, LP receiver, liquid pumps). Photos are from those brochures.
// Ammonia: ODP 0, GWP 0, ASHRAE 34 safety class B2L (ASHRAE, Bitzer refrigerant report); normal
// boiling point −33.3 °C; not compatible with copper or brass (Danfoss, ASHRAE Journal); smell at
// about 5 ppm, with olfactory fatigue (ATSDR); India's Factories Act, Second Schedule: 25 ppm over
// 8 hours, 35 ppm over 15 minutes. R404A GWP 3,922, R134a 1,430, R22 ODP 0.055. Kigali Amendment:
// India freezes HFCs in 2028 and cuts 85% by 2047 (UNEP, PIB). Ice water close to 0 °C: IIR.
// {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/refrigeration/";

export default function Page() {
  return (
    <Site
      title="Ammonia Falling Film Chiller Manufacturer in Chennai, India | Tavron Engineers"
      description="Ammonia (NH3) falling film chillers that make ice water close to 0 °C for dairies and food plants, 10 to 1,000 kW, laser-welded SS 304 or SS 316 plates. Ammonia or Freon, compared."
      ogType="product"
      path="ammonia-falling-film-chiller.html"
      image={`${dir}falling-film-chiller-plates.jpg`}
      active="menu_ammoniaChiller"
      wa="a quotation for an ammonia falling film chiller"
    >
      <Product
        name="Ammonia falling film chiller"
        title="Ammonia falling film chillers"
        category="Falling film chiller"
        intro="Chillers that make ice water close to 0 °C on ammonia, the natural refrigerant with no ozone or global warming effect. Water runs as a thin film over laser-welded stainless-steel plates, from 10 to 1,000 kW, for dairies and food plants."
        photo={[`${dir}falling-film-chiller-plates.jpg`, 909, 914, "Falling film chiller with its laser-welded pillow plates visible above the ice water tank"]}
        facts={[["Capacity", "10 to 1,000 kW"], ["Refrigerant", "Ammonia (R717)"], ["Plates", "Laser-welded SS 304 or SS 316"], ["Climate effect", "None: GWP 0, ODP 0"]]}
        range={{
          title: "Ammonia or Freon",
          lead: "Both make the same ice water. They differ in what they do to the climate, how they must be handled, and the size of plant they suit.",
          table: {
            head: ["", "Ammonia (R717)", "Freon, such as R404A or R134a"],
            rows: [
              ["Ozone depletion", "None", "None for HFCs; R22, an HCFC, is being phased out"],
              ["Global warming potential", "0", "3,922 for R404A, 1,430 for R134a"],
              ["Safety class, ASHRAE 34", "B2L: higher toxicity, lower flammability", "A1: lower toxicity, no flame spread"],
              ["Pipes and fittings", "Steel or stainless steel; never copper or brass", "Copper can be used"],
              ["Phase-down", "None", "HFCs: India freezes use in 2028 and cuts it 85% by 2047"],
              ["Our ice water systems", "10,000 to 5,00,000 litres of milk a day", "1,000 to 20,000 litres a day"],
            ],
          },
          note: "Global warming potential over 100 years, against carbon dioxide at 1. Phase-down under the Kigali Amendment to the Montreal Protocol.",
        }}
        stories={[
          {
            title: "How the chiller works",
            img: [`${dir}falling-film-chiller-top.jpg`, 546, 591, "Falling film chiller from above: distribution trays over the plate section and the ice water tank with its outlets"],
            text: [
              "Water returning from the plant is spread over the top of vertical, laser-welded stainless-steel plates and runs down both faces as a thin film, while ammonia boils inside the plates. The chilled water falls into the tank below and is pumped back to the plant. Our distribution keeps every plate wetted, so the whole surface does its work.",
              "Because the water runs open over the plates, it can be chilled close to 0 °C, the ice water food plants need to bring products down to 3–4 °C (International Institute of Refrigeration). An ice bank stores cold as ice built in quiet hours, to meet a peak; a falling film chiller makes ice water as it is used. Many dairies use both. {{Lowest ice water temperature your chillers deliver}}",
            ],
          },
          {
            title: "The ammonia plant around it",
            img: ["assets/img/projects/Ref_Equi/NH3Compressor.jpg", 500, 375, "Ammonia reciprocating compressor"],
            text: [
              "Our ammonia ice water systems serve dairies handling 10,000 to 5,00,000 litres of milk a day. The chiller is one part of a plant we build around it: reciprocating or screw compressors with loading and unloading, so they run efficiently at part load; receivers in IS 2062 or IS 515 steel, hydro-tested to the required pressure; plate or atmospheric condensers; an LP receiver sized so no liquid is carried over to the compressors; and liquid pumps that spread the refrigerant evenly.",
              "Ammonia does not harm the ozone layer and has no global warming effect, so it sits outside the HFC phase-down that India begins in 2028. For a plant that will run for decades, that means a refrigerant that will stay available.",
            ],
          },
          {
            title: "Working safely with ammonia",
            text: [
              "Ammonia is toxic, which is why it is safety class B2L. Most people smell it at about 5 ppm, far below harmful levels, so small leaks are noticed early; but the nose tires with exposure, so smell is no substitute for detectors (ATSDR). India's Factories Act limits workers' exposure to 25 ppm over an 8-hour shift and 35 ppm over any 15 minutes.",
              "Ammonia attacks copper and brass, so the whole system is built in steel and stainless steel. Gas detectors belong in the machinery room and at the chiller, connected to the plant's controls so they raise the alarm and start ventilation. {{Do you fit ammonia gas detectors as standard, and at what alarm levels?}}",
            ],
          },
        ]}
        specs={[
          ["Capacity", "10 to 1,000 kW"],
          ["Refrigerant", "Ammonia (R717)"],
          ["Plates", "Laser-welded pillow plates in SS 304 or SS 316"],
          ["Water distribution", "Designed to wet every plate"],
          ["Ice water temperature", "{{Lowest ice water temperature your chillers deliver}}"],
          ["Compressors", "Reciprocating or screw, with loading and unloading; single stage, or double stage for low temperatures"],
          ["Condensers", "Plate, atmospheric, shell and tube or evaporative"],
          ["Receivers", "IS 2062 or IS 515 steel, hydro-tested"],
          ["Control", "Automatic temperature control; PLC with data logging"],
          ["Uses", "Dairy and milk processing plants, milk reception and chilling centres, bulk milk cooling, food and beverage, industrial liquid cooling"],
        ]}
        faq={[
          ["Is ammonia safe in a dairy?", "Yes, with the right design. It is toxic, so it is piped in steel, kept to the machinery room and chiller, and watched by gas detectors. Its sharp smell at about 5 ppm gives early warning of small leaks."],
          ["Why can't ammonia systems use copper?", "Ammonia attacks copper and brass, so ammonia plants are built in steel and stainless steel."],
          ["What is the exposure limit for ammonia in India?", "The Factories Act sets 25 ppm averaged over an 8-hour shift and 35 ppm over any 15 minutes."],
          ["Ammonia or Freon?", "Mostly by size. Our ammonia systems serve dairies of 10,000 to 5,00,000 litres of milk a day, and Freon systems 1,000 to 20,000. Ammonia has no global warming effect and is not being phased down."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[
          ["Falling film chiller", "downloads/Falling%20Film%20Chiller.pdf", "431 KB"],
          ["Refrigeration equipment", "downloads/Refrigeration.pdf", "891 KB"],
        ]}
        related={[
          ["Freon falling film chillers", "freon-falling-film-chiller.html"],
          ["Refrigeration systems", "RefrigerationEquipments.html"],
          ["Refrigeration automation", "refrigeration-automation.html"],
          ["Glycol systems", "glycol-system.html"],
        ]}
      />
    </Site>
  );
}
