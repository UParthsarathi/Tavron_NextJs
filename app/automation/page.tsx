import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

const dir = "assets/img/automation/";

export default function Page() {
  return (
    <Site
      title={"PLC, SCADA & Process Automation for Dairy and Food Plants | Tavron Engineers"}
      description="PLC and MCC panels, PLC, HMI and SCADA programming (Siemens, Allen-Bradley, Delta), installation, commissioning and retrofits for process plants."
      path="automation.html"
      image={`${dir}PanelBuilding.jpg`}
      active="menu_automation"
      wa="to discuss automation for my plant"
    >
      <Product
        name="Automation"
        title="Automation for process plants"
        category="Industrial automation"
        intro="We build PLC and MCC panels, write the PLC, HMI and SCADA programs, and install and commission them on site. We also convert legacy PLC and PID systems to current controls."
        photo={[`${dir}PanelBuilding.jpg`, 600, 450, "Stainless-steel control panel with indicator lamps and switches"]}
        facts={[["PLCs", "Siemens, Allen-Bradley, Delta"], ["SCADA", "WinCC, FactoryTalk, InTouch"], ["Drawings", "AutoCAD, as DWG, PDF and paper"], ["Scope", "Panel to start-up"]]}
        range={{
          title: "What we do",
          label: "Service",
          items: [
            { tab: "PLC programming", name: "PLC programming", text: "New programs, upgrades, and troubleshooting of existing ones.", img: [`${dir}plc.jpg`, 808, 509, "PLC wiring diagram"], data: [["Platforms", "Siemens, Allen-Bradley, Delta and others"]] },
            { tab: "HMI", name: "HMI programming", text: "Screens designed to your requirement, with clear feedback to the operator to avoid unnecessary downtime.", img: [`${dir}HMI.jpg`, 800, 474, "HMI layout screen of a process plant"] },
            { tab: "SCADA", name: "SCADA systems", text: "SCADA-based plant operation, for processes with a lot of data, equipment spread over long distances, or critical control.", img: [`${dir}SCADA1.jpg`, 800, 450, "SCADA screen of a falling film evaporator"], data: [["Platforms", "Siemens WinCC, FactoryTalk View, Wonderware InTouch"], ["Includes", "Alarms and events, data logging and reports, user access control, remote monitoring"]] },
            { tab: "Commissioning", name: "Installation and commissioning", text: "Controls installation and upgrades, field testing and commissioning, and support through start-up.", img: [`${dir}INSTALLATION-AND-COMISIONING.jpg`, 960, 824, "Control panel installed beside process equipment"] },
            { tab: "Retrofits", name: "Retrofits", text: "Legacy PLC and PID systems converted to current-generation PLC control, for faster cycles, higher output, and less waste and rework.", img: [`${dir}RETROFITTING.jpg`, 800, 450, "SCADA screen of a CIP system"] },
          ],
        }}
        stories={[
          {
            title: "One team for the process and its controls",
            img: [`${dir}AUTOMATION-PROJECT.jpg`, 600, 450, "Process tanks and control panel in an automated plant"],
            text: [
              "Our design, mechanical, electrical and instrumentation engineers work in-house, so the people who build the plant also write its controls. We have automated CIP systems, evaporators, dryers, butter and ghee plants, milk plants, sterilizers, refrigeration and cosmetics plants.",
              "Automation lowers production cost, gives the same product every batch, and makes operators safer. SCADA logs process and production data, keeps historical reports and records every alarm and event, so each batch can be traced.",
            ],
          },
          {
            title: "Panels and instruments",
            text: [
              "We build PLC, MCC and PCC panels to order, with VFD and servo drives, automatic and manual modes, motor protection, safety systems, and alarm and fault indication.",
              "On the plant we fit temperature, pressure, flow and level transmitters, conductivity and pH measurement, control valves and positioners, and proximity and limit sensors. Every job comes with a full control drawing package.",
            ],
          },
          {
            title: "New plant or retrofit",
            text: [
              "A new plant gets panels, programs and SCADA designed together. An existing plant can move from legacy PLC or PID controls to current PLCs, and staying on the platform it already uses keeps spares and skills common.",
              "An HMI on each machine is enough for a single process; SCADA suits plants with a lot of data or equipment far apart. Keep backups of every program and update them after each change. Tell us what the plant makes and what it runs on today, and we will propose a scope.",
            ],
            cta: ["Talk to us about your plant", "contact.html"],
          },
        ]}
        specs={[
          ["Panels", "PLC, MCC and PCC panels, built to order"],
          ["PLC", "Siemens, Allen-Bradley, Delta and others"],
          ["Drives", "VFD and servo drive integration"],
          ["Operation", "Automatic and manual modes, HMI"],
          ["Protection", "Motor protection and safety systems; alarm and fault indication"],
          ["Instruments", "Temperature, pressure, flow and level transmitters; conductivity and pH; control valves and positioners; proximity and limit sensors"],
          ["SCADA", "Siemens WinCC, Allen-Bradley FactoryTalk View, Wonderware InTouch"],
          ["SCADA features", "Alarms and events, historical data and reports, production tracking, user access and security, remote monitoring and diagnostics"],
          ["Refrigeration control", "Compressor start and stop, temperature and pressure monitoring, defrost and energy monitoring"],
          ["Drawings", "Full control drawing package in AutoCAD, as DWG, PDF and paper"],
          ["On site", "Installation, testing, commissioning, start-up support"],
        ]}
        faq={[
          ["Which PLCs do you work with?", "Siemens, Allen-Bradley, Delta and others."],
          ["Can you upgrade an old control system?", "Yes. We convert legacy PLC and PID systems to current-generation PLC control."],
          ["Do you supply drawings?", "Yes, a full control drawing package in AutoCAD, as DWG, PDF and paper."],
          ["Do you commission on site?", "Yes: installation, testing, commissioning and support through start-up."],
        ]}
        files={[["Automation", "downloads/Automation.pdf", "954 KB"]]}
        related={[
          ["CIP systems", "cipsystem.html"],
          ["Refrigeration systems", "RefrigerationEquipments.html"],
          ["Liquid milk processing plant", "milkprocessing.html"],
        ]}
      />
    </Site>
  );
}
