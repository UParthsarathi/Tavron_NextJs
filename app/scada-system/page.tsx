import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "SCADA SYSTEM 2026.docx" (real-time monitoring and control, PLC and HMI
// integration, central operation, alarms and events, historical logging and reports, production
// tracking, user access and security, remote monitoring and diagnostics, uses) and their automation
// brochure (what SCADA is and when it is best; end-to-end traceability; projects), whose screens
// these are; platforms as on the automation page. What must be recorded: Tetra Pak Dairy Processing
// Handbook, "Designing a process line" (pasteurisation temperature and holding time recorded
// automatically) and "Cleaning of dairy equipment" (CIP flow, temperature, time and conductivity
// monitored and recorded). {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/scada/";

export default function Page() {
  return (
    <Site
      title="SCADA Systems for Dairy and Food Plants (WinCC, FactoryTalk, InTouch), Chennai | Tavron Engineers"
      description="SCADA for dairy, food, pharmaceutical and powder plants: central monitoring and control, alarms, historical records and batch reports, on Siemens WinCC, FactoryTalk View or InTouch."
      ogType="product"
      path="scada-system.html"
      image={`${dir}cip-scada.jpg`}
      active="menu_scada"
      wa="a quotation for a SCADA system"
    >
      <Product
        name="SCADA"
        title="SCADA systems"
        category="SCADA system"
        intro="Computer-based control systems that show and run a whole plant from one place: every tank, line and machine on screen, every alarm and event recorded, and the history of each batch kept for reports and traceability."
        photo={[`${dir}cip-scada.jpg`, 1281, 721, "SCADA screen of a CIP system with tanks, pumps, valves and their states", "whole"]}
        facts={[["Platforms", "WinCC, FactoryTalk, InTouch"], ["Integration", "PLC and HMI"], ["Records", "Alarms, events, history"], ["Access", "User levels, remote"]]}
        range={{
          title: "What to record, process by process",
          lead: "SCADA can log any signal, but some records are what prove the process was done right. These are the ones a dairy keeps.",
          table: {
            head: ["Process", "What is logged", "Why"],
            rows: [
              ["Pasteuriser", "Heating temperature, holding time and flow diversion", "Proof that every litre was pasteurised; the temperature and holding time must be recorded automatically"],
              ["CIP", "Flow, temperature, time and conductivity of each step", "Proof that each circuit was cleaned as programmed"],
              ["Tanks and silos", "Level, temperature and agitator running", "Stock on hand and an unbroken cold chain"],
              ["Evaporators and dryers", "Temperatures, pressures, vacuum and flows", "Steady product, and a record of each run"],
              ["Refrigeration", "Pressures, temperatures, compressor running and energy", "Energy use, and early warning of a fault"],
            ],
          },
          note: "Pasteuriser and CIP records as in the Tetra Pak Dairy Processing Handbook. {{How reports are delivered: printed, exported to Excel or PDF, or emailed?}}",
        }}
        stories={[
          {
            title: "What SCADA adds to PLCs and HMIs",
            img: ["assets/img/automation/SCADA1.jpg", 800, 450, "SCADA screen of a falling film evaporator", "whole"],
            text: [
              "A PLC runs each machine, and an HMI is the touch screen on that machine's panel. SCADA sits above them: a computer system that gathers the data from every PLC in the plant, shows the whole process on one set of screens, and lets the operator run it from a control room. It suits processes with a lot of data to gather and analyse, equipment spread over long distances, or critical control in fast-moving processes.",
              "An HMI on each machine is enough for a single process. Once a plant has several processes feeding each other, such as reception, pasteurisation, tanks, filling and CIP, SCADA lets one operator see where every product is and what every machine is doing.",
            ],
          },
          {
            title: "Alarms, records and reports",
            img: [`${dir}spray-dryer-scada.jpg`, 1013, 622, "SCADA screen of a spray dryer with its chamber, cyclones, fans and heaters", "whole"],
            text: [
              "Every alarm and event is recorded with its time, and process values are logged to history, so any batch can be traced back through the temperatures, flows and times it saw. Production data is tracked as it is made, and reports are drawn from the same history.",
              "Users log in with their own access level, so an operator can run the plant while only an engineer can change settings. With remote monitoring, the plant can be watched and faults diagnosed from outside the control room. {{Do you provide remote support after handover, and how?}}",
            ],
          },
          {
            title: "Planning a SCADA system",
            text: [
              "Start from the process: list the signals to show, the ones to log and how often, and the reports you need. A plant that already runs on Siemens, Allen-Bradley or another make is best kept on the same platform, so spares and skills stay common; we work in Siemens WinCC, Allen-Bradley FactoryTalk View and Wonderware InTouch.",
              "We have delivered SCADA and PLC automation for single and double-circuit CIP, evaporators, dryers, lab spray dryers, butter and ghee plants, milk processing plants, sterilizers, cosmetics mixing and refrigeration. {{Do you supply the SCADA computers, UPS and backups as part of the system?}}",
            ],
          },
        ]}
        specs={[
          ["Monitoring and control", "Real-time, from a central control room"],
          ["Integration", "PLC and HMI"],
          ["Measurements", "Temperature, pressure, flow and level"],
          ["Alarms", "Alarm and event management"],
          ["Records", "Historical data logging and reporting; production data tracking"],
          ["Control", "Automated process control"],
          ["Security", "User access levels and security management"],
          ["Remote", "Remote monitoring and diagnostics"],
          ["Platforms", "Siemens WinCC, Allen-Bradley FactoryTalk View, Wonderware InTouch"],
          ["Uses", "Dairy and milk processing, food and beverage, pharmaceuticals, chemical and process plants, powder processing, CIP and utilities"],
        ]}
        faq={[
          ["Do I need SCADA, or is an HMI enough?", "An HMI on each machine is enough for a single process. SCADA suits plants with several processes, a lot of data, or equipment spread far apart."],
          ["Can SCADA records support a food safety audit?", "Yes. Pasteurisation temperature and holding time, and the flow, temperature, time and conductivity of each CIP step, are logged with every alarm and event, and can be reported batch by batch."],
          ["Can I watch the plant from outside?", "Yes, remote monitoring and diagnostics are available."],
          ["Can SCADA be added to an existing plant?", "Yes. We connect to the PLCs already there, or convert legacy PLC and PID controls first, and keep to the platform you use where we can."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[["Automation", "downloads/Automation.pdf", "954 KB"]]}
        related={[
          ["Automation", "automation.html"],
          ["Control panels", "control-panels.html"],
          ["Instrumentation", "instrumentation.html"],
          ["Valve clusters", "valve-clusters.html"],
        ]}
      />
    </Site>
  );
}
