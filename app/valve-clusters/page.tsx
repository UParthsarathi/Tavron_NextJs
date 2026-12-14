import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's valve cluster brochure (downloads/TanksWithValveCluster.pdf: clusters
// run by control logic that sends each liquid to its destination by switching each valve, with no
// cross-contamination between two products through the same valve), whose renders these are; the
// company profile (automatic dairies up to 10,00,000 LPD with valve cluster and SCADA control); the
// CIP brochure (pneumatic butterfly and seat valves). Tavron's "VALUE CLUSTERS 2026.docx" describes
// powder collection and discharge instead, so only its general points are used and the mismatch is
// asked below. Valve facts: Tetra Pak Dairy Processing Handbook, "Pipes, valves and fittings" (valves
// in clusters to minimise dead ends; a free drain between product and CIP; the four ways to separate
// two lines; seat, butterfly and double-seat mix-proof valves). {{…}} marks what Tavron still has to give.

const dir = "assets/img/valve-cluster/";

export default function Page() {
  return (
    <Site
      title="Valve Cluster & Valve Manifold Manufacturer for Dairy Tank Farms, Chennai | Tavron Engineers"
      description="Hygienic valve clusters that route milk, products and CIP between tanks under PLC and SCADA control, with no cross-contamination. Mix-proof, seat and butterfly valves compared."
      ogType="product"
      path="valve-clusters.html"
      image={`${dir}valve-cluster.jpg`}
      active="menu_valveClusters"
      wa="a quotation for a valve cluster"
    >
      <Product
        name="Valve clusters"
        category="Valve cluster"
        intro="Groups of hygienic valves that connect a tank farm to its lines, so the control system can send each product, and the cleaning solution, exactly where it should go. One tank fills, another empties and a third is cleaned, all at once and with no mixing."
        photo={[`${dir}valve-cluster.jpg`, 563, 462, "Valve cluster of hygienic valves with blue actuators on a stainless-steel stand"]}
        facts={[["Construction", "Stainless steel"], ["Valves", "Pneumatic, PLC-switched"], ["Control", "PLC with SCADA or HMI"], ["Cleaning", "CIP"]]}
        range={{
          title: "Four ways to keep two lines apart",
          lead: "Wherever a product line meets another line, or a cleaning line, it has to be possible to close the two off from each other. The Tetra Pak handbook shows four ways to do the same job.",
          table: {
            head: ["Arrangement", "How it separates the lines", "Switching"],
            rows: [
              ["Swing bend", "A loose pipe bend is moved by hand to connect one line or the other, so there is a visible gap between them", "Manual"],
              ["Three shut-off valves", "Two closed valves with an open drain valve between them, so any leak runs to drain", "Automatic"],
              ["One shut-off and one change-over valve", "The same separation and switching with two valves", "Automatic"],
              ["One mix-proof valve", "Two seals in one valve with a drained leakage chamber between them", "Automatic"],
            ],
          },
          note: "Arrangements from the Tetra Pak Dairy Processing Handbook. Whichever is used, there must always be a free drain opening between product and cleaning solution. {{Which valve makes you use, and whether mix-proof valves are standard in your clusters}}",
        }}
        stories={[
          {
            title: "What a valve cluster does",
            img: [`${dir}tank-farm.jpg`, 915, 686, "Render of two insulated tanks piped to two valve clusters at floor level"],
            text: [
              "A dairy's tanks each connect to several lines: reception, the lines to processing and filling, and the CIP supply and return. Rather than valves scattered along the pipework, the valves are gathered into clusters near the tanks. Grouping them keeps dead ends short, which matters because product left standing in a dead end can't be cleaned out (Tetra Pak Dairy Processing Handbook).",
              "The PLC switches each valve to set up a route, so each liquid goes to its correct destination and two different products never mix, even where they pass through the same valve. With the cluster on SCADA, the operator sees every route and valve position on screen. We build complete automatic dairies of up to 10,00,000 litres a day with valve clusters and SCADA control.",
            ],
          },
          {
            title: "Mix-proof valves",
            text: [
              "A mix-proof valve, also called a double-seat valve, has two independent seals between the two lines, with a leakage chamber between them that is open to the drain. If a seal ever fails, the leak runs out of the leakage pipe where it can be seen, instead of into the other line. That is what allows one line to be cleaned with hot lye while milk flows in the line next to it.",
              "During cleaning, each plug is lifted slightly from its seat in turn, so the seat itself is cleaned too. The handbook lists the benefits as cleanability, less risk of water hammer and no product spillage.",
            ],
          },
          {
            title: "Seat, butterfly or mix-proof",
            text: [
              "Butterfly valves are simple shut-off valves with a straight-through flow and very low pressure drop, gentle enough for products like yoghurt; it takes two of them to switch a flow between lines. Seat valves come as shut-off valves or as change-over valves with three to five ports. Mix-proof valves go wherever product and cleaning solution meet. Our CIP systems use pneumatic butterfly and seat valves.",
              "A cluster is laid out for the plant it serves: how many tanks, which lines and which routes have to run at the same time. Tell us the tanks and the routes, and we'll design the cluster with its control logic. {{Your Word file for this item describes powder collection and controlled discharge; is that a different product, or should this page cover valve clusters for liquids?}}",
            ],
          },
        ]}
        specs={[
          ["Construction", "Robust stainless steel, hygienic design for food, dairy and pharmaceuticals. {{Grade: SS 304 or SS 316?}}"],
          ["Valves", "Pneumatic butterfly and seat valves. {{Which valve makes you use, and whether mix-proof valves are standard in your clusters}}"],
          ["Control", "PLC control logic switches each valve; routes shown on SCADA or HMI"],
          ["Separation", "No cross-contamination between products, or between product and CIP"],
          ["Cleaning", "CIP, with easy operation and maintenance"],
          ["Design", "Laid out for your tanks, lines and routes"],
          ["Uses", "Dairy tank farms and milk plants, food and beverage, pharmaceuticals"],
        ]}
        faq={[
          ["What is a valve cluster?", "A group of valves at the tanks that connects each tank to the plant's lines. The PLC opens and closes them to set up each route, so tanks can be filled, emptied and cleaned at the same time."],
          ["What is a mix-proof valve?", "A valve with two seals and a drained leakage chamber between them. A leaking seal shows at the leakage pipe instead of letting one liquid into the other."],
          ["Can I clean one tank while others are in production?", "Yes. That is the main reason for a valve cluster: the CIP route is kept apart from the product routes, with a drain between them."],
          ["Why does there have to be a drain between product and CIP?", "So that if a valve leaks, the leak goes to drain where it can be seen, and cleaning solution can never be pushed into product."],
          ["How long does delivery take?", "{{Delivery time from order}}. {{Do you install and commission it, and what is the warranty?}}"],
        ]}
        files={[
          ["Tanks with valve cluster", "downloads/TanksWithValveCluster.pdf", "423 KB"],
          ["CIP systems", "downloads/CIP%20systems.pdf", "660 KB"],
        ]}
        related={[
          ["Piping solutions", "piping-solutions.html"],
          ["Milk silos and storage tanks", "tanks.html"],
          ["CIP systems", "cipsystem.html"],
          ["SCADA systems", "scada-system.html"],
        ]}
      />
    </Site>
  );
}
