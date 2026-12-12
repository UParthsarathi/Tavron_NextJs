import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

const dir = "assets/img/pumps/";

export default function Page() {
  return (
    <Site
      title="SS Centrifugal Pump Manufacturer in Chennai, India | Tavron Engineers"
      description="Stainless-steel sanitary centrifugal pumps from 500 to 1,00,000 LPH, head up to 60 MWC, for milk, juice, syrups, chemicals and pharmaceutical liquids."
      ogType="product"
      path="pumps.html"
      image={`${dir}pumps1b.jpg`}
      active="menu_pumps"
      wa="a quotation for SS centrifugal pumps"
    >
      <Product
        name="SS centrifugal pumps"
        category="Centrifugal pump"
        intro="Sanitary stainless-steel centrifugal pumps for milk, juice, syrups and other liquids. From 500 to 1,00,000 LPH, with heads up to 60 MWC."
        photo={[`${dir}pumps1b.jpg`, 500, 400, "Three stainless-steel centrifugal pumps"]}
        facts={[["Capacity", "500 to 1,00,000 LPH"], ["Head", "Up to 60 MWC"], ["Material", "SS 304 or SS 316"], ["Fittings", "SMS or DIN"]]}
        stories={[
          {
            title: "What the pump does in your plant",
            img: [`${dir}pumps2b.jpg`, 500, 400, "Stainless-steel centrifugal pumps with motor shrouds"],
            text: [
              "A centrifugal pump moves liquid by spinning an impeller. The liquid enters at the centre, is flung outward by the vanes and leaves through the casing under pressure. There are no valves or pistons inside, so the flow is smooth and there is little to wear or clean.",
              "In a dairy or food plant these pumps do most of the liquid transfer: unloading tankers into silos, feeding pasteurizers, moving product between tanks and circulating CIP solution. An open impeller lets the same pump handle viscous products and pulps, and it can work under vacuum.",
            ],
          },
          {
            title: "Sizing a pump",
            img: [`${dir}pumps4b.jpg`, 500, 400, "Two stainless-steel pumps with motor shrouds"],
            text: [
              "Start with the flow at the busiest point, such as tanker unloading or the pasteurizer feed, and size for that peak rather than the daily average. Then the head: the pressure the pump must develop to lift the liquid and push it through pipes, bends, valves and equipment such as a plate heat exchanger or a CIP spray ball.",
              "The product matters too. Milk, juice and CIP solutions pump easily; syrups, concentrates and pulps need the open impeller and a larger motor. SS 316 is the better choice for salty or acidic products and strong cleaning chemicals. Tell us the liquid, the flow and the line, and we will select the pump.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
          {
            title: "Running and care",
            text: [
              "Never run a centrifugal pump dry. The mechanical seal relies on the liquid for cooling and lubrication, so start the pump with the suction line full and its valve open, and keep air out of the suction side.",
              "The pump is usually cleaned in place with the rest of the line, and dismantles quickly when it needs cleaning or inspection by hand. Seal faces and O-rings are the parts that wear, and replacing them is routine maintenance.",
            ],
          },
        ]}
        specs={[
          ["Capacity", "500 to 1,00,000 LPH"],
          ["Head", "Up to 60 MWC"],
          ["Vacuum", "Suitable for operation under vacuum"],
          ["Material", "SS 304 or SS 316"],
          ["Impeller", "Open, for viscous products and pulps"],
          ["Shaft seal", "Mechanical"],
          ["Fittings", "SMS or DIN"],
          ["Feet", "Adjustable ball feet"],
          ["Drive", "Coupled to an electric motor, or monobloc; petrol and diesel engine versions available"],
          ["Uses", "Milk, cream, juice, syrups, beer, wine, chemicals, pharmaceutical formulations, furnace cooling water"],
        ]}
        faq={[
          ["Can it pump thick products like fruit pulp or syrup?", "Yes. The open impeller is designed for viscous products and pulps. For very thick products, send us the details and we'll confirm the right pump before you order."],
          ["What does 60 MWC mean?", "MWC is metres of water column, the usual measure of pump head. A pump rated at 60 MWC can develop pressure equal to a 60-metre column of water."],
          ["Should I choose SS 304 or SS 316?", "SS 304 suits most milk, juice and food duty. Choose SS 316 for salty or acidic products, or where strong cleaning chemicals are used."],
          ["Is there a version without an electric motor?", "Yes. Petrol and diesel engine versions are available."],
        ]}
        files={[
          ["SS centrifugal pump", "downloads/SS%20Centrifugal%20Pump.pdf", "4.0 MB"],
          ["Stainless-steel pumps", "downloads/Pumps.pdf", "6.9 MB"],
        ]}
        related={[
          ["Milk silos and storage tanks", "tanks.html"],
          ["CIP systems", "cipsystem.html"],
          ["Liquid milk processing plant", "milkprocessing.html"],
        ]}
      />
    </Site>
  );
}
