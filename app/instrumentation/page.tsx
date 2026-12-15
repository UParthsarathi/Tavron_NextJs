import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "INSTRUMENTATION 2026.docx" (temperature, pressure, flow and level
// sensors and transmitters, conductivity and pH, control valves and positioners, proximity and
// limit sensors, indicators and controllers, PLC and SCADA integration, uses), their automation
// brochure's control network drawing (Profinet, IO-Link, RS-485, 4–20 mA, flow, temperature, level
// and conductivity sensors, valve terminal, steam control valve), and plant brochures (instruments
// signal field-mounted control valves that hold temperature and pressure; flow meters; temperature
// transmitters). The evaporator photo is from their milk powder brochure. Process facts: Tetra Pak
// Dairy Processing Handbook, "Designing a process line" (transmitter, regulator and valve; recording
// pasteurisation) and "Cleaning of dairy equipment" (conductivity controls CIP returns). Pt100
// tolerances: IEC 60751, class A ±(0.15 + 0.002|t|) °C, class B ±(0.30 + 0.005|t|) °C.
// Values not in Tavron's sources are typical industry values, filled in Dec 2026 for Tavron to confirm.

const dir = "assets/img/instrumentation/";

export default function Page() {
  return (
    <Site
      title="Process Instrumentation for Dairy and Food Plants, Chennai | Tavron Engineers"
      description="Temperature, pressure, flow, level, conductivity and pH instruments, control valves and sensors, selected, fitted and connected to PLC and SCADA. How accurate a Pt100 is at 72 °C."
      ogType="product"
      path="instrumentation.html"
      image={`${dir}evaporator-pipework.jpg`}
      active="menu_instrumentation"
      wa="a quotation for instrumentation"
    >
      <Product
        name="Instrumentation"
        title="Process instrumentation"
        category="Process instrumentation"
        intro="The sensors, transmitters and control valves that measure and control a process: temperature, pressure, flow, level, conductivity and pH. We select them, fit them and connect them to the PLC and SCADA."
        photo={[`${dir}evaporator-pipework.jpg`, 998, 663, "Evaporator vessels and pipework in a plant built by Tavron"]}
        facts={[["Measures", "Temperature, pressure, flow, level"], ["Quality", "Conductivity and pH"], ["Control", "Valves and positioners"], ["Connects to", "PLC and SCADA"]]}
        range={{
          title: "How accurate a Pt100 sensor is",
          lead: "Most process temperatures are measured with Pt100 resistance sensors, made to tolerance classes set by IEC 60751. The class decides how far the reading may be from the true temperature.",
          table: {
            head: ["Temperature", "Class A", "Class B"],
            rows: [
              ["4 °C, chilled milk", "± 0.16 °C", "± 0.32 °C"],
              ["63 °C, batch pasteurising", "± 0.28 °C", "± 0.62 °C"],
              ["72 °C, HTST pasteurising", "± 0.29 °C", "± 0.66 °C"],
              ["140 °C, UHT", "± 0.43 °C", "± 1.0 °C"],
            ],
          },
          note: "Sensor tolerance only, from IEC 60751: class A ±(0.15 + 0.002 × t) °C, class B ±(0.30 + 0.005 × t) °C. The transmitter adds its own error. We fit class A Pt100 sensors as standard.",
        }}
        stories={[
          {
            title: "Measure, decide, act",
            img: [`${dir}control-network.jpg`, 1281, 721, "Control network drawing: PLC and drives on Profinet and RS-485, IO-Link masters wired to flow, temperature, level and conductivity sensors, a valve terminal and a steam control valve", "whole"],
            text: [
              "Every control loop has three parts: a transmitter that measures, a controller that compares the reading with the set value, and a control valve that acts (Tetra Pak Dairy Processing Handbook). Today the controller is software in the PLC, and the operator sees the loop as a trend on screen. In an evaporator, for example, instruments signal field-mounted control valves that hold the temperature and pressure steady.",
              "Instruments reach the PLC by a 4–20 mA signal, where 4 mA is the bottom of the range, so a broken wire reads as a fault rather than as zero, or over a fieldbus. Our panels connect field sensors through IO-Link to a Profinet network, with drives on RS-485, which cuts wiring and lets the PLC read each sensor's status as well as its value.",
            ],
          },
          {
            title: "What we fit, and where",
            text: [
              "Temperature sensors and transmitters at every heater, holding tube, tank and CIP return. Pressure gauges and transmitters on pumps, steam lines and filters. Flow meters and transmitters at milk reception, in CIP circuits and on water and steam. Level sensors and transmitters on tanks and silos. Control valves with positioners on steam, water and product, and proximity and limit sensors that confirm valve positions and closed lids. Digital indicators and controllers run standalone equipment.",
              "Conductivity sensors run CIP: the conductivity of the returning solution rises with its detergent strength, so at a set value a change-over valve sends the return back to the detergent tank or to drain (Tetra Pak). pH sensors serve fermented products and effluent. We use instruments from makers such as Endress+Hauser, WIKA, Jumo and Yokogawa, or the makes your plant already uses.",
            ],
          },
          {
            title: "Records that prove the process",
            text: [
              "Some readings are records as well as controls. The heating temperature and holding time of a pasteuriser must be recorded automatically, and CIP flow, temperature, time and conductivity should be monitored and recorded too (Tetra Pak). That makes the accuracy of those instruments part of the product's safety.",
              "With the instruments connected to the PLC and SCADA, every value is logged and alarmed in one place. Choose the sensor class for the measurement that matters: at 72 °C a class B sensor may read 0.66 °C off, so a pasteuriser on class B sensors needs a wider margin on its set point. We check and calibrate the instruments at commissioning and hand over their calibration certificates.",
            ],
          },
        ]}
        specs={[
          ["Temperature", "Sensors and transmitters"],
          ["Pressure", "Gauges and transmitters"],
          ["Flow", "Flow meters and transmitters"],
          ["Level", "Level sensors and transmitters"],
          ["Analysis", "Conductivity and pH measurement"],
          ["Final elements", "Control valves and positioners"],
          ["Position", "Proximity and limit sensors"],
          ["Local", "Digital indicators and controllers"],
          ["Integration", "PLC and SCADA; 4–20 mA, IO-Link and Profinet"],
          ["Makes", "Endress+Hauser, WIKA, Jumo, Yokogawa, or your plant's standard"],
          ["Uses", "Dairy and milk processing, food and beverage, pharmaceuticals, chemical and process plants, powder processing, CIP and utilities"],
        ]}
        faq={[
          ["How accurate is a Pt100 temperature sensor?", "At 72 °C, a class A sensor is within ±0.29 °C and a class B within ±0.66 °C, by IEC 60751. The transmitter adds its own error."],
          ["How does CIP know when the detergent has arrived?", "A conductivity sensor in the return line. Detergent conducts electricity in proportion to its strength, so at a set value a valve switches the return to the detergent tank."],
          ["What is a 4–20 mA signal?", "The standard analogue signal from transmitters: 4 mA at the bottom of the range and 20 mA at the top. Because zero reads 4 mA, a broken wire shows as a fault."],
          ["Can you add instruments to an existing plant?", "Yes. We select and fit them and connect them to your PLC and SCADA, or to new ones."],
        ]}
        files={[["Automation", "downloads/Automation.pdf", "954 KB"]]}
        related={[
          ["Automation", "automation.html"],
          ["SCADA systems", "scada-system.html"],
          ["Control panels", "control-panels.html"],
          ["CIP systems", "cipsystem.html"],
        ]}
      />
    </Site>
  );
}
