import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's batch pasteurizer brochure (downloads/BatchPasteurizer.pdf: SS 304/316,
// PUF and glass-wool insulation, geared-motor agitator, temperature transmitter and indicator,
// hygienic outlet, 1,000/2,000/3,000 L, SS 304 panel with auto and manual operation, imported
// instruments). Tavron sent no Word file; which tanks they mean by "process tanks" is asked below.
// Jackets are left to the dimple jacket page. Process facts: FSSAI 2.1.1 (version of 07.05.2025):
// pasteurisation is every particle at 63 °C for 30 minutes, or 72 °C for 15 seconds, then cooled at
// once to 4 °C or less. Worked out: milk 1.03 kg/L × 3.9 kJ/kg °C × 59 °C; steam at 3 bar gives
// 2,133 kJ/kg; 1 TR = 3.517 kW. {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/process-tanks/";

export default function Page() {
  return (
    <Site
      title="Process Tank & Batch Pasteurizer Manufacturer in Chennai, India | Tavron Engineers"
      description="Insulated stainless-steel process tanks and batch pasteurizers of 1,000, 2,000 and 3,000 litres, with agitator, temperature instruments and auto or manual panel. Heat, steam and cooling per batch."
      ogType="product"
      path="process-tanks.html"
      image={`${dir}batch-pasteurizer-tank.jpg`}
      active="menu_processTanks"
      wa="a quotation for a process tank"
    >
      <Product
        name="Process tanks"
        category="Process tank"
        intro="Insulated stainless-steel tanks with agitators for heating, holding and cooling milk and other liquids in batches, such as batch pasteurising. A temperature transmitter and an SS control panel run each batch automatically or by hand."
        photo={[`${dir}batch-pasteurizer-tank.jpg`, 682, 923, "Batch pasteurizer tank with agitator drive, its insulation cladding being fitted"]}
        facts={[["Sizes", "1,000, 2,000 and 3,000 L"], ["Material", "SS 304 or SS 316"], ["Insulation", "PUF and glass wool"], ["Control", "Automatic or manual"]]}
        range={{
          title: "What one batch of milk takes",
          lead: "Pasteurising milk in a tank means heating every particle to at least 63 °C, holding it there for 30 minutes and cooling it at once to 4 °C or less (FSSAI's standard for milk products, 2.1.1). This is the heat that goes into and out of each tank.",
          table: {
            head: ["Tank", "Heat, 4 to 63 °C", "Steam per batch", "Cooling back to 4 °C in an hour"],
            rows: [
              ["1,000 L", "about 240 MJ", "about 110 kg", "about 66 kW (19 TR)"],
              ["2,000 L", "about 475 MJ", "about 220 kg", "about 130 kW (37 TR)"],
              ["3,000 L", "about 710 MJ", "about 335 kg", "about 200 kW (56 TR)"],
            ],
          },
          note: "Worked out for milk at 1.03 kg a litre and 3.9 kJ/kg °C, steam at 3 bar and no heat recovered; heat lost to the room comes on top. {{Which tanks you count as process tanks (batch pasteurisers, cream ripening, curd, ice cream mix ageing?) and any other sizes}}",
        }}
        stories={[
          {
            title: "One tank, several jobs",
            text: [
              "A process tank changes the product rather than just storing it: it heats, holds, cools or cultures a batch while the agitator keeps every litre at the same temperature. The same build works as a batch pasteuriser, a cream ripening tank, a tank for setting curd or culturing yoghurt, or an ageing tank for ice cream mix; what changes is the temperature programme.",
              "Batch pasteurising suits small dairies and products made in small lots, because one tank heats, holds and cools with no plate pack to clean. FSSAI accepts it as pasteurisation as long as every particle reaches 63 °C for 30 minutes and the milk is cooled straight after to 4 °C or less.",
            ],
          },
          {
            title: "Heating, holding and control",
            img: [`${dir}process-tank-panel.jpg`, 441, 376, "Stainless-steel control panel with three temperature controllers and push buttons"],
            text: [
              "The tank is heated and cooled through a jacket on its wall; which jacket suits your steam and ice water is explained on our dimple jacket page. {{Standard jacket, heating medium and cooling medium on these tanks}}. PUF and glass-wool insulation keep the temperature steady through the 30-minute hold without the jacket working.",
              "A temperature transmitter feeds the SS 304 control panel, which runs the batch automatically or by hand, with imported instruments for accurate temperature readings. The agitator's geared motor keeps the milk moving, so the jacket heats it evenly and no corner stays cool through the hold. {{Does the panel record hold time and temperature for each batch?}}",
            ],
          },
          {
            title: "When a batch tank stops making sense",
            text: [
              "Add up a batch. If heating takes 45 minutes and cooling an hour, the hold, emptying and cleaning bring it to about three hours, so one tank manages two or three batches a shift. The cooling load is also large for the volume: cooling 3,000 litres in an hour needs about 56 tons of refrigeration.",
              "Once your daily milk outgrows two or three batches a shift, an HTST pasteuriser does the same job continuously and reuses most of its heat through regeneration, the milk coming in warmed by the milk going out. Tell us your daily volume and products, and we'll tell you which fits.",
            ],
          },
        ]}
        specs={[
          ["Sizes", "1,000, 2,000 and 3,000 L. {{Other sizes}}"],
          ["Material", "SS 304 or SS 316"],
          ["Insulation", "PUF and glass wool"],
          ["Agitator", "Geared motor drive"],
          ["Instruments", "Temperature transmitter and indicator; imported instruments"],
          ["Outlet", "Hygienic valves"],
          ["Mounting", "Legs with adjustable ball feet"],
          ["Control panel", "SS 304, automatic and manual operation"],
          ["Jacket and media", "{{Standard jacket, heating medium and cooling medium on these tanks}}"],
        ]}
        faq={[
          ["Is batch pasteurising allowed for milk?", "Yes. FSSAI's definition of pasteurisation includes heating every particle to at least 63 °C and holding it for 30 minutes, then cooling it at once to 4 °C or less."],
          ["How long does a batch take?", "About three hours if heating takes 45 minutes and cooling an hour, counting the 30-minute hold, emptying and cleaning. Faster heating and cooling need more steam and refrigeration."],
          ["Can the same tank make curd or ripen cream?", "Yes. The agitator, jacket and controls work the same way for any batch heated, held or cooled to a programme. Tell us the products you'll make in it."],
          ["Which jacket do I need?", "It depends on the heating and cooling media and their pressure. Our dimple jacket page compares dimple, limpet and conventional jackets."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[
          ["Batch pasteurizer", "downloads/BatchPasteurizer.pdf", "284 KB"],
          ["Stainless-steel equipment", "downloads/SS%20Epuipment.pdf", "898 KB"],
        ]}
        related={[
          ["Dimple jacket tanks", "dimpleJacket.html"],
          ["HTST pasteurizers", "pasteurisers.html"],
          ["Mixing tanks", "mixing-tanks.html"],
          ["Curd and yogurt plant", "CurdYogurtProcessing.html"],
        ]}
      />
    </Site>
  );
}
