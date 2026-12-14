import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "GLYCOL SYSTEM 2026.docx" (chilled glycol circulation, insulated storage
// and buffer tanks, circulation pumps, plate heat exchanger integration, automatic temperature
// monitoring, PLC and SCADA, custom capacities, uses), the company profile (Freon / ammonia
// refrigeration, glycol and cold store systems) and the Refrigeration brochure (plate evaporator for
// brine, glycol and water: low hold-up, low approach, SS 316 or titanium plates, CR or HNBR gaskets).
// The photos are the plate evaporator from that brochure and the dimple jacket tank. Glycol data:
// Dow, DOWFROST Heat Transfer Fluid technical data sheet, form 180-01314-1019: freezing points of
// inhibited propylene glycol by weight, the advice to protect at least 3 °C below the lowest
// expected temperature, and low acute oral toxicity, used where contact with food could occur.
// {{…}} marks what Tavron still has to give (npm run fills).

const ref = "assets/img/projects/Ref_Equi/";

export default function Page() {
  return (
    <Site
      title="Glycol Chilling System Manufacturer in Chennai, India | Tavron Engineers"
      description="Glycol systems that circulate chilled propylene glycol below 0 °C for process cooling, fermentation, jacketed tanks and cold stores. How strong a mix each temperature needs."
      ogType="product"
      path="glycol-system.html"
      image={`${ref}PlateHeatExchangersEvaporator.jpg`}
      active="menu_glycol"
      wa="a quotation for a glycol system"
    >
      <Product
        name="Glycol system"
        title="Glycol systems"
        category="Glycol chilling system"
        intro="Systems that chill a mix of glycol and water below 0 °C and circulate it from insulated buffer tanks to wherever the plant needs cold: plate heat exchangers, jacketed tanks, fermentation and cold stores. On Freon or ammonia, with PLC and SCADA control."
        photo={[`${ref}PlateHeatExchangersEvaporator.jpg`, 500, 375, "Plate evaporator with refrigerant piping, used to chill glycol, brine or water"]}
        facts={[["Coolant", "Propylene glycol and water"], ["Evaporator", "Plate, SS 316 or titanium"], ["Storage", "Insulated buffer tanks"], ["Control", "PLC and SCADA"]]}
        range={{
          title: "How much glycol each temperature needs",
          lead: "Water freezes at 0 °C, so anything colder needs glycol in the water. The more glycol, the lower it freezes; but a stronger mix is thicker to pump, so it should be only as strong as the coldest point needs.",
          table: {
            head: ["Propylene glycol, by weight", "Freezes at", "Coldest it should see, with a 3 °C margin"],
            rows: [
              ["20%", "−7.1 °C", "−4.1 °C"],
              ["25%", "−9.6 °C", "−6.6 °C"],
              ["30%", "−12.7 °C", "−9.7 °C"],
              ["35%", "−16.4 °C", "−13.4 °C"],
              ["40%", "−21.1 °C", "−18.1 °C"],
              ["50%", "−33.5 °C", "−30.5 °C"],
            ],
          },
          note: "Freezing points of inhibited propylene glycol from Dow's DOWFROST data sheet. Dow advises a mix that protects at least 3 °C below the lowest temperature expected; in a chiller that is the evaporator surface, which runs colder than the glycol leaving it. {{Glycol strength and supply temperature you usually design for}}",
        }}
        stories={[
          {
            title: "Why glycol instead of ice water",
            text: [
              "Ice water stops at 0 °C. When a process needs coolant below that, for a cold store, for holding a product near freezing, or to give a heat exchanger a bigger temperature difference, the water needs glycol to keep it liquid. Glycol also protects the pipes from freezing and bursting.",
              "For food plants the usual choice is inhibited propylene glycol. Dow notes its low acute oral toxicity, which is why it is used where contact with food or beverages could occur. Its inhibitors protect the system from corrosion; Dow advises adjusting them in mixes weaker than 30%. {{Which glycol you fill systems with, and how often it should be tested}}",
            ],
          },
          {
            title: "How we build a glycol system",
            text: [
              "A refrigeration unit on Freon or ammonia chills the glycol in a plate evaporator: SS 316 or titanium plates with CR or HNBR gaskets, with a low hold-up volume and a small approach between the refrigerant and the glycol. The cold glycol goes to insulated storage and buffer tanks, which smooth out sudden loads, and circulation pumps send it round the plant.",
              "At each user, a plate heat exchanger or a jacket passes the cold to the product. Temperatures are monitored automatically and the system runs on PLC control, with SCADA where the plant has it, so supply and return temperatures and every alarm are recorded. We size each system to its loads.",
            ],
          },
          {
            title: "Where the glycol goes",
            img: ["assets/img/dimpleJacket/dimple-jacket.jpg", 500, 783, "Vertical tank with a laser-welded dimple jacket"],
            text: [
              "In dairies, glycol cools jacketed tanks and the final section of plate heat exchangers. It holds fermentation and reaction temperatures in food, pharmaceutical and chemical plants, cools cold stores, and serves industrial process cooling wherever water alone would freeze.",
              "Tell us each user's load and the temperature it needs, and we will size the chiller, tanks, pumps and glycol strength together. {{Range of glycol system sizes you have built}}",
            ],
          },
        ]}
        specs={[
          ["Coolant", "Propylene glycol and water, mixed for the lowest temperature"],
          ["Refrigeration", "Freon or ammonia"],
          ["Evaporator", "Plate type, SS 316 or titanium plates, CR or HNBR gaskets"],
          ["Storage", "Insulated storage and buffer tanks"],
          ["Circulation", "Circulation pumps"],
          ["Users", "Plate heat exchangers, jacketed tanks, cold stores"],
          ["Control", "Automatic temperature monitoring; PLC, SCADA option"],
          ["Capacity", "{{Range of glycol system sizes you have built}}"],
          ["Uses", "Dairy and milk processing, food and beverage, pharmaceuticals, chemical and process plants, fermentation and reactions, industrial process cooling, cold storage"],
        ]}
        faq={[
          ["What glycol strength do I need?", "One that protects at least 3 °C below the coldest point in the system. For example, 30% propylene glycol by weight freezes at −12.7 °C, so it suits glycol down to about −9.7 °C."],
          ["Propylene or ethylene glycol?", "Propylene glycol for food plants: it has low acute oral toxicity and is used where contact with food or beverages could occur."],
          ["Why not just use ice water?", "Ice water cannot go below 0 °C. Glycol lets the coolant run colder, for cold stores and close temperature control, without freezing in the pipes."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[["Refrigeration equipment", "downloads/Refrigeration.pdf", "891 KB"]]}
        related={[
          ["Refrigeration systems", "RefrigerationEquipments.html"],
          ["Dimple jacket tanks", "dimpleJacket.html"],
          ["Cold rooms and freezing rooms", "cold-room.html"],
          ["Refrigeration automation", "refrigeration-automation.html"],
        ]}
      />
    </Site>
  );
}
