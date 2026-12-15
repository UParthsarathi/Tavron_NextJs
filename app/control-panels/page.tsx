import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "CONTROL PANELS 2026.docx" (PLC panels, MCC and PCC panels, HMI, VFD and
// servo drives, automatic and manual modes, motor protection and safety, temperature, pressure,
// flow and level control, alarm and fault indication, custom design, uses), their automation
// brochure (tailor-made PLC and MCC panels; full control drawing package in AutoCAD as DWG, PDF and
// paper), whose photos these are, and the batch pasteuriser brochure (SS 304 control panel, auto and
// manual). Enclosure ratings: IEC 60529 IP codes. Values not in Tavron's sources are typical industry values, filled in Dec 2026 for Tavron to confirm.

const dir = "assets/img/control-panels/";

export default function Page() {
  return (
    <Site
      title="Control Panel Manufacturer (PLC, MCC, PCC, VFD Panels) in Chennai, India | Tavron Engineers"
      description="PLC, MCC, PCC and VFD control panels built to order for dairy, food, pharmaceutical and powder plants, with HMI, drives, motor protection and full drawings. Which IP rating for which area."
      ogType="product"
      path="control-panels.html"
      image="assets/img/automation/panel.jpg"
      active="menu_controlPanels"
      wa="a quotation for a control panel"
    >
      <Product
        name="Control panels"
        category="Electrical control panel"
        intro="PLC, MCC and PCC panels designed and built to order, with HMI touch screens, VFD and servo drives, motor protection and safety systems. Every panel comes with its full set of control drawings."
        photo={["assets/img/automation/panel.jpg", 808, 509, "Open control panel with drives, PLC modules, relays and neatly routed wiring"]}
        facts={[["Panels", "PLC, MCC, PCC"], ["Drives", "VFD and servo"], ["Operation", "Automatic and manual"], ["Drawings", "AutoCAD: DWG, PDF, paper"]]}
        range={{
          title: "Which enclosure where",
          lead: "An enclosure's IP rating says what it keeps out: the first digit dust, the second water. Pick it for the room the panel stands in.",
          table: {
            head: ["Rating", "Dust", "Water", "Where it suits"],
            rows: [
              ["IP54", "Dust-protected", "Splashing from any direction", "Electrical and MCC rooms"],
              ["IP55", "Dust-protected", "Low-pressure jets from any direction", "Dry process areas and plant rooms"],
              ["IP65", "Dust-tight", "Water jets from any direction", "Process areas that get wet, powder areas"],
              ["IP66", "Dust-tight", "Powerful water jets", "Areas hosed down during cleaning"],
            ],
          },
          note: "Ratings as defined in IEC 60529; the code describes the test the enclosure passed. We build enclosures in powder-coated mild steel for dry panel rooms and in SS 304 for wet and wash-down areas, to IP54 or IP55, and IP65 where they are hosed down.",
        }}
        stories={[
          {
            title: "PLC, MCC and PCC panels",
            img: [`${dir}plc-panel.jpg`, 878, 1170, "Tall grey control panel with an HMI screen and indicator lamps on its door"],
            text: [
              "A PCC, or power control centre, takes the incoming supply and distributes it. An MCC, or motor control centre, holds the starters, drives and protection for the plant's motors: pumps, agitators, homogenisers, fans and compressors. The PLC panel holds the controller and its inputs and outputs, and runs the process; small plants often combine the PLC and MCC in one panel.",
              "VFDs vary motor speed, so a pump can match the flow needed instead of being throttled, and an agitator can run gently. Servo drives give precise positioning where a machine needs it. Every panel has automatic and manual modes, so equipment can be run by hand during start-up and maintenance.",
            ],
          },
          {
            title: "Built to be safe and easy to run",
            img: [`${dir}control-panel-front.jpg`, 573, 635, "Stainless-steel control panel front with rows of indicator lamps, selector switches and push buttons"],
            text: [
              "Motors are protected against overload and short circuit, and safety systems such as emergency stops and interlocks stop the process safely when they must. Alarm and fault indication, on lamps or the HMI, tells the operator what has gone wrong and where, which shortens downtime.",
              "The panels control temperature, pressure, flow and level through the plant's instruments and valves. We design each panel for its process, and every panel comes with a complete control drawing package in AutoCAD, delivered as DWG, PDF and paper copies, kept up to date through later upgrades. Panels are built to IEC 61439, with components from makers such as Siemens, Schneider Electric, ABB and Allen-Bradley.",
            ],
          },
          {
            title: "Choosing the enclosure",
            text: [
              "In a dairy, panels near the process get splashed and hosed down during cleaning, so they need a dust-tight, water-jet-proof enclosure, often in stainless steel; our batch pasteuriser panels, for example, are SS 304. Panels in a separate electrical room can be lighter-rated. Powder areas need dust-tight enclosures, because fine dust inside a panel is both a fault and a fire risk.",
              "Drives give off heat, so a panel full of VFDs needs ventilation or cooling sized for the room it stands in. Tell us the motors, the instruments and where the panel will stand, and we'll design it. Panels with a few drives are cooled by filtered fans; panels full of drives, or standing in hot rooms, get panel air conditioners.",
            ],
          },
        ]}
        specs={[
          ["Panel types", "PLC automation panels, MCC and PCC electrical panels"],
          ["Operator interface", "HMI touch screen"],
          ["Drives", "VFD and servo drive integration"],
          ["Modes", "Automatic and manual operation"],
          ["Protection", "Motor protection and safety systems"],
          ["Control", "Temperature, pressure, flow and level"],
          ["Indication", "Alarm and fault indication"],
          ["Design", "Customised to the process"],
          ["Drawings", "Complete control drawing package in AutoCAD: DWG, PDF and paper"],
          ["Enclosure", "Powder-coated mild steel or SS 304; IP54 to IP65"],
          ["Uses", "Dairy and milk processing, food and beverage, pharmaceuticals, chemical and process plants, powder processing, industrial machinery and utilities"],
        ]}
        faq={[
          ["What is the difference between a PLC panel and an MCC panel?", "The PLC panel holds the controller that runs the process. The MCC holds the starters, drives and protection for the motors. Small plants often combine them."],
          ["Which IP rating do I need?", "IP54 is enough in a dry electrical room. Near the process, where panels get wet or are hosed down, choose IP65 or IP66."],
          ["Why use VFDs?", "They vary motor speed, so pumps and agitators run at what the process needs. That saves energy and is gentler on the product than throttling."],
          ["Do you supply drawings?", "Yes, a complete control drawing package in AutoCAD, as DWG, PDF and paper copies."],
        ]}
        files={[["Automation", "downloads/Automation.pdf", "954 KB"]]}
        related={[
          ["Automation", "automation.html"],
          ["SCADA systems", "scada-system.html"],
          ["Instrumentation", "instrumentation.html"],
          ["Process tanks", "process-tanks.html"],
        ]}
      />
    </Site>
  );
}
