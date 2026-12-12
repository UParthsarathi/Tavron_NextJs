import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title="CIP System Manufacturer in Chennai, India | Tavron Engineers"
      description="Skid-mounted cleaning-in-place (CIP) systems for dairy and food plants: one to four tanks, single or multiple circuits, PLC and HMI, 20,000 to 40,000 l/h."
      ogType="product"
      path="cipsystem.html"
      image="assets/img/projects/MilkProcessing/milkpro2b.jpg"
      active="menu_cipsystem"
      wa="a quotation for a CIP system"
    >
      <Product
        name="CIP systems"
        category="CIP system"
        intro="Cleaning-in-place systems that clean dairy and food plants automatically, without taking them apart. Skid-mounted, with one to four or more tanks and one or more cleaning circuits, run by PLC and HMI."
        photo={["assets/img/projects/MilkProcessing/milkpro2b.jpg", 700, 394, "Skid-mounted CIP system with tanks, pumps and control panel"]}
        facts={[["Tanks", "One to four or more"], ["Circuits", "Single or multiple"], ["Supply pump", "20,000 to 40,000 l/h"], ["Control", "PLC and HMI"]]}
        range={{
          title: "Supply pump options",
          lead: "The supply pump must move cleaning solution through the largest pipe in your plant at 1.5 m/s or more.",
          table: {
            head: ["Flow", "Pressure", "Motor"],
            rows: [
              ["20,000 l/h", "4 bar", "5.5 kW"],
              ["30,000 l/h", "5 bar", "7.5 kW"],
              ["40,000 l/h", "5 bar", "11 kW"],
            ],
          },
        }}
        stories={[
          {
            title: "How the system is built",
            img: ["assets/img/projects/cip/CIPTechnicalData.jpg", 550, 340, "Rendering of a CIP module with four tanks"],
            text: [
              "CIP cleans production plant where it stands, without dismantling it or changing it from its production state. Each system is sized by its number of tanks, one for each solution, and its number of circuits, the cleaning runs that go on at the same time.",
              "The modules are pre-assembled on a skid and compact enough to transport easily. The tanks are assembled on site beside them and connected with prepared piping, and an operator panel runs the system with the PLC cabinet on the skid.",
            ],
          },
          {
            title: "Choosing tanks and circuits",
            img: ["assets/img/projects/cip/CIPAdvantages.png", 935, 506, "CIP tanks and piping on site"],
            text: [
              "Each tank holds one solution: pre-rinse water, caustic, acid or hot water. Separate caustic and acid tanks let the solutions be reused across cycles instead of being made up fresh each time.",
              "If tanks and lines must be cleaned while other equipment is still producing, you need more than one circuit. The pipe sizes in your plant decide the supply pump. A standard sequence suits most plants, and a customised one handles special equipment.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
          {
            title: "Cleaning you can check",
            text: [
              "Flow, concentration and temperature are held to set values and monitored on every cycle, and the HMI shows them, so a poor clean can be traced. Typically caustic runs at 70–90 °C and acid at up to 70 °C, and disinfection can be cold or warm.",
              "The conductivity meter shows the strength of each solution and controlled dosing tops it up, which keeps chemical use down. Check tank spray balls for blocked holes and look at cleaned surfaces after a cycle.",
            ],
          },
        ]}
        specs={[
          ["Tanks", "One to four or more: pre-rinse water, caustic, acid, hot water"],
          ["Circuits", "Single or multiple, running at the same time"],
          ["Sequence", "Standard or customised"],
          ["Mounting", "Pre-assembled skid; tanks assembled on site"],
          ["Tank construction", "SS 316 inner shell, SS 304 outer shell"],
          ["Valves", "Pneumatic butterfly and seat valves"],
          ["Measurement", "Flow meter, conductivity meter"],
          ["Caustic (NaOH)", "70–90 °C"],
          ["Acid (HNO3)", "0–70 °C"],
          ["Pipe velocity", "At least 1.5 m/s"],
          ["Control", "Siemens S7 or Delta AS series PLC with HMI; SCADA optional"],
        ]}
        faq={[
          ["How many tanks does a CIP system need?", "From one to four or more: pre-rinse water, caustic, acid and hot water. The cleaning your plant needs decides it."],
          ["Can two cleaning circuits run at once?", "Yes. Our systems run single or multiple circuits at the same time."],
          ["Can the system be expanded later?", "Yes. The modular skids are designed to be customised and expanded."],
          ["What do you need from me for a quotation?", "The equipment to be cleaned, how many circuits should run at once, your largest pipe size, your current cleaning routine and your PLC preference."],
        ]}
        files={[["CIP systems", "downloads/CIP%20systems.pdf", "661 KB"]]}
        related={[
          ["Automation", "automation.html"],
          ["Milk silos and storage tanks", "tanks.html"],
          ["Liquid milk processing plant", "milkprocessing.html"],
        ]}
      />
    </Site>
  );
}
