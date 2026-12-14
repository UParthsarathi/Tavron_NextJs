import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "PIPING SOLUTIONS 2026.docx" (SS 304/316, smooth internal finish,
// designed and fabricated to order, TIG welding, routing, supports and fittings, CIP-compatible,
// leak-proof, ready for automation, uses) and their plant brochures ("proper and elegant piping to
// international standard"). Photos: their CIP brochure and milk processing project. Design facts:
// Tetra Pak Dairy Processing Handbook: "Pipes, valves and fittings" (welded permanent joints, unions
// where parts come off, SMS/DIN/BS/IDF-ISO unions, slope 1:200 to 1:1000, no pockets, 2–3 m above the
// floor, free to expand), "Cleaning of dairy equipment" (1.5–3.0 m/s in CIP; no dead ends) and
// "Designing a process line" (about 3 m/s for milk). The table is worked out from tube bores.
// {{…}} marks what Tavron still has to give (npm run fills).

const dir = "assets/img/piping/";

export default function Page() {
  return (
    <Site
      title="Hygienic Process Piping (SS 304, SS 316) for Dairy and Food Plants, Chennai | Tavron Engineers"
      description="Hygienic stainless-steel process piping designed, TIG-welded and installed for dairy, food, beverage and pharmaceutical plants. Flow for each tube size, slopes, dead legs and CIP velocity."
      ogType="product"
      path="piping-solutions.html"
      image={`${dir}tank-pipework.jpg`}
      active="menu_piping"
      wa="a quotation for process piping"
    >
      <Product
        name="Piping solutions"
        title="Hygienic process piping"
        category="Process piping"
        intro="Stainless-steel process piping designed, TIG-welded and installed to connect your equipment into one plant. Smooth inside, laid to drain and built to be cleaned in place, in SS 304 or SS 316."
        photo={[`${dir}tank-pipework.jpg`, 803, 435, "Stainless-steel pipework and valves running over insulated tanks"]}
        facts={[["Material", "SS 304 or SS 316"], ["Joining", "TIG welding"], ["Cleaning", "CIP-compatible"], ["Design", "To your plant"]]}
        range={{
          title: "Flow each tube size carries",
          lead: "Cleaning in place needs 1.5 to 3.0 m/s in the pipes to make the flow turbulent enough to scour them, and milk itself is kept to about 3 m/s (Tetra Pak Dairy Processing Handbook). So each size has a flow the CIP pump must reach, and a most it should carry.",
          table: {
            head: ["Tube, outside × wall", "Bore", "At 1.5 m/s", "At 3 m/s"],
            rows: [
              ["25 × 1.2 mm (1 in)", "22.6 mm", "about 2,200 L/h", "about 4,300 L/h"],
              ["38 × 1.2 mm (1.5 in)", "35.6 mm", "about 5,400 L/h", "about 10,800 L/h"],
              ["51 × 1.2 mm (2 in)", "48.6 mm", "about 10,000 L/h", "about 20,000 L/h"],
              ["63.5 × 1.6 mm (2.5 in)", "60.3 mm", "about 15,400 L/h", "about 30,800 L/h"],
              ["76.1 × 1.6 mm (3 in)", "72.9 mm", "about 22,500 L/h", "about 45,100 L/h"],
              ["101.6 × 2.0 mm (4 in)", "97.6 mm", "about 40,400 L/h", "about 80,800 L/h"],
            ],
          },
          note: "Worked out from the bore of common dairy tube sizes. {{Tube standards and sizes you use, such as ISO 2037, DIN 11850 or ASTM A270}}",
        }}
        stories={[
          {
            title: "Welded where it can be, opened where it must be",
            img: ["assets/img/projects/MilkProcessing/milkpro7b.jpg", 700, 525, "Plate pasteuriser with its stainless-steel process piping in a plant room"],
            text: [
              "Permanent joints in a dairy line are welded; unions are used only where equipment, instruments or a length of pipe must come off for cleaning, repair or replacement (Tetra Pak Dairy Processing Handbook). Every union is a joint ring that can leak or trap product, so a good layout has as few as it needs.",
              "We TIG-weld the piping and fabricate it to fit the plant, with the routing, supports and fittings worked out so it joins the equipment cleanly. Unions come in several standards, such as SMS, DIN, BS and IDF/ISO, and clamp fittings; keeping one standard through a plant keeps the gaskets and spares common. {{Do you purge the inside of the tube with gas when welding, and do you use orbital welding?}}",
            ],
          },
          {
            title: "Laid to drain and to clean",
            text: [
              "Lines should slope slightly, between 1 in 200 and 1 in 1,000, so they drain themselves, with no pockets where product or rinse water can collect. They usually run 2 to 3 metres above the floor, firmly supported but free to grow and shrink as hot cleaning solution follows cold milk (Tetra Pak Dairy Processing Handbook).",
              "There must be no dead ends that the cleaning solution cannot reach or flow through. A branch to a closed valve, a capped tee or an instrument on a long stub holds product that CIP never touches, so we keep branches short, put valves at the main line and gather them in valve clusters where many lines meet.",
            ],
          },
          {
            title: "Sizing the lines",
            text: [
              "The table above sets the limits. A line carrying 10,000 litres an hour of milk is a 2-inch line, at about 1.5 m/s; in a 1.5-inch line the same milk would run at about 2.8 m/s, near the top of the range. The CIP pump has to reach at least 1.5 m/s in the largest line it cleans, which is why one big line can set the size of the whole CIP system.",
              "We design and fabricate piping for dairies, food and beverage plants, pharmaceuticals, chemical plants and pulp processing, as part of our own plants or to connect equipment you already have. Tell us the equipment, the products and the flows, and we'll lay out the piping. {{Internal surface finish you deliver, Ra}}",
            ],
          },
        ]}
        specs={[
          ["Material", "SS 304 or SS 316"],
          ["Inside surface", "Smooth internal finish for hygienic processing. {{Internal surface finish you deliver, Ra}}"],
          ["Joining", "TIG welding; unions where parts must come off"],
          ["Design", "Customised design and precision fabrication"],
          ["Routing", "Pipe routing, supports and fittings to suit the plant"],
          ["Cleaning", "CIP-compatible arrangements, laid to drain"],
          ["Connections", "Leak-proof; integrated with your process equipment"],
          ["Automation", "Suitable for automated process systems and valve clusters"],
          ["Tube standards", "{{Tube standards and sizes you use, such as ISO 2037, DIN 11850 or ASTM A270}}"],
          ["Uses", "Dairy and milk processing, food and beverage, pharmaceuticals, chemical and process plants, pulp processing, beverage and liquid processing"],
        ]}
        faq={[
          ["What pipe size do I need for 10,000 litres an hour?", "A 2-inch (51 mm) line, where 10,000 litres an hour runs at about 1.5 m/s. The table above gives the range for each size."],
          ["How fast must CIP flow through the pipes?", "1.5 to 3.0 m/s. At that speed the flow is turbulent and scours the pipe walls clean."],
          ["Why do the pipes slope?", "So they drain completely after production and cleaning. A slope of 1 in 200 to 1 in 1,000 is enough, as long as there are no pockets."],
          ["Should joints be welded or clamped?", "Welded wherever the line stays in place. Clamps and unions only where equipment or instruments have to come off."],
          ["SS 304 or SS 316?", "SS 304 for most milk and food lines. SS 316, which contains molybdenum, stands up better to salty products and chlorides."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[["CIP systems", "downloads/CIP%20systems.pdf", "660 KB"]]}
        related={[
          ["Valve clusters", "valve-clusters.html"],
          ["CIP systems", "cipsystem.html"],
          ["SS centrifugal pumps", "pumps.html"],
          ["Liquid milk processing plant", "milkprocessing.html"],
        ]}
      />
    </Site>
  );
}
