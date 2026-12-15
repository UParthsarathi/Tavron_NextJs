import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "AUTOMATION OF REFRIGERATION & SCADA 2026.docx" (PLC automation, SCADA
// monitoring, HMI, automatic compressor start and stop, temperature and pressure monitoring, chiller,
// ammonia, Freon, glycol and cold room control, alarms, data logging and reports, energy monitoring,
// defrost control, remote monitoring and diagnostics, uses) and the Refrigeration brochure
// (compressors with loading and unloading, designed for part load; IBT accumulator with process
// controls). Photos: the control panel from the Automation brochure, and the compressor section and
// IBT accumulator from the Refrigeration brochure. Ammonia levels: ATSDR medical management
// guidelines (smell at about 5 ppm, eye irritation at 20 ppm, olfactory fatigue); India's Factories
// Act, Second Schedule (25 ppm over 8 hours, 35 ppm over 15 minutes), the same as NIOSH's REL;
// NIOSH IDLH 300 ppm.
// Values not in Tavron's sources are typical industry values, filled in Dec 2026 for Tavron to confirm.

const ref = "assets/img/projects/Ref_Equi/";

export default function Page() {
  return (
    <Site
      title="Refrigeration Automation & SCADA for Dairy and Cold Stores | Tavron Engineers"
      description="PLC and SCADA control for ammonia and Freon refrigeration, chillers, glycol systems and cold rooms: compressors, alarms, defrost, data logging and energy. What each level of ammonia in the air means."
      ogType="product"
      path="refrigeration-automation.html"
      image={`${ref}CompressorSection.jpg`}
      active="menu_refrigerationAutomation"
      wa="to discuss refrigeration automation"
    >
      <Product
        name="Refrigeration automation"
        title="Refrigeration automation and SCADA"
        category="Refrigeration control system"
        intro="PLC and SCADA control that runs a plant's whole cold side together: compressors, ammonia and Freon chillers, glycol, ice banks and cold rooms. Temperatures and pressures watched, alarms raised, defrost timed, and every reading and kilowatt-hour recorded."
        photo={["assets/img/control-panels/control-panel-front.jpg", 573, 635, "Stainless-steel control panel front with rows of indicator lamps, selector switches and push buttons"]}
        facts={[["Control", "PLC with HMI"], ["Monitoring", "SCADA, remote"], ["Covers", "Compressors to cold rooms"], ["Records", "Alarms, trends, energy"]]}
        range={{
          title: "Ammonia in the air, and what each level means",
          lead: "In an ammonia plant, gas detectors are part of the control system. Their alarms should come well before the levels where people are at risk.",
          table: {
            head: ["Ammonia in air", "What it means"],
            rows: [
              ["About 5 ppm", "Most people smell it. The nose tires with exposure, so smell is no warning on its own (ATSDR)"],
              ["20 ppm", "Eyes begin to sting (ATSDR)"],
              ["25 ppm", "The most a worker may be exposed to on average over an 8-hour shift (Factories Act; NIOSH the same)"],
              ["35 ppm", "The most over any 15 minutes (Factories Act; NIOSH the same)"],
              ["300 ppm", "Immediately dangerous to life or health (NIOSH)"],
            ],
          },
          note: "ppm: parts of ammonia per million parts of air. Factories Act, 1948, Second Schedule. Our detectors give a first alarm at 20 ppm, which starts the ventilation, and a second at 30 ppm, which sounds the plant alarm.",
        }}
        stories={[
          {
            title: "One system for the whole cold side",
            img: [`${ref}CompressorSection.jpg`, 500, 375, "Ammonia compressor section with motors and piping"],
            text: [
              "A dairy's cold comes from several machines that depend on each other: compressors, condensers, chillers, ice banks, glycol loops and cold rooms. The PLC starts and stops the compressors and loads and unloads them to match the demand, since our compressors are built for part load. It watches suction and discharge pressures and every temperature, and controls the chillers, glycol circulation and cold rooms, on ammonia or Freon.",
              "Operators run the plant from an HMI touchscreen at the panel, and SCADA shows the whole cold side on one screen, with each machine's state and every reading.",
            ],
          },
          {
            title: "Alarms, records and energy",
            img: [`${ref}IBTAccumulator.jpg`, 500, 321, "IBT accumulator with insulated piping"],
            text: [
              "When a temperature or pressure goes out of range, or a machine trips, the system raises an alarm and shows where and what. Every reading is logged in real time, so historical reports show what a cold room or chiller did on any day, which is the record a food plant needs for its chilled and frozen products.",
              "Energy consumption is monitored, so the plant can see what its cold costs. Defrost cycles in freezer rooms run automatically, and remote monitoring and diagnostics let faults be traced without a visit. Remote access is through a secure VPN, with each user logging in with their own password.",
            ],
          },
          {
            title: "Gas detection for ammonia",
            text: [
              "Ammonia's smell warns of small leaks, but people stop noticing it after a while, so ammonia plants rely on detectors in the machinery room and near the evaporators. Wired to the PLC, a detector at its first level raises the alarm and starts ventilation; at a higher level it can stop the plant and call for evacuation.",
              "India's Factories Act limits a worker's exposure to 25 ppm over a shift and 35 ppm over any 15 minutes, so detector alarms are set below those levels. We supply and wire the ammonia gas detectors, from makers such as Dräger and Honeywell.",
            ],
          },
        ]}
        specs={[
          ["Controller", "PLC"],
          ["Operator interface", "HMI touchscreen"],
          ["Supervision", "SCADA, centralised monitoring"],
          ["Compressors", "Automatic start and stop, loading and unloading"],
          ["Monitoring", "Temperatures and pressures"],
          ["Systems controlled", "Ammonia and Freon refrigeration, chillers, glycol circulation, cold rooms and freezing rooms"],
          ["Defrost", "Automatic defrost cycles"],
          ["Alarms", "Alarm and fault notification"],
          ["Records", "Real-time data logging, historical reports, energy consumption"],
          ["Remote", "Remote monitoring and diagnostics; over a secure VPN with individual logins"],
          ["Uses", "Dairy and milk processing, industrial refrigeration, ammonia and Freon chiller plants, glycol systems, cold rooms and freezing rooms, food and beverage, pharmaceutical and chemical plants"],
        ]}
        faq={[
          ["Can you automate an existing refrigeration plant?", "Yes. We retrofit PLC and SCADA control to existing refrigeration plants, keeping the compressors and equipment already there."],
          ["At what level is ammonia dangerous?", "India's Factories Act limits exposure to 25 ppm over an 8-hour shift and 35 ppm over 15 minutes. NIOSH puts the level immediately dangerous to life or health at 300 ppm."],
          ["Can I see my cold rooms from my office?", "Yes. SCADA shows every room's temperature and alarms on one screen, and remote monitoring makes it available away from the plant."],
        ]}
        files={[
          ["Automation", "downloads/Automation.pdf", "954 KB"],
          ["Refrigeration equipment", "downloads/Refrigeration.pdf", "891 KB"],
        ]}
        related={[
          ["SCADA systems", "scada-system.html"],
          ["Refrigeration systems", "RefrigerationEquipments.html"],
          ["Ammonia falling film chillers", "ammonia-falling-film-chiller.html"],
          ["Cold rooms and freezing rooms", "cold-room.html"],
        ]}
      />
    </Site>
  );
}
