import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title={"Tubular Heat Exchanger & Tubular Pasteurizer Manufacturer | Tavron Engineers"}
      description="Skid-mounted tubular pasteurizers and heaters for juice, milk and liquid egg, from 250 LPH, with automatic steam control and PID or PLC control."
      ogType="product"
      path="tubularheat.html"
      image="assets/img/tubular/tubular.jpg"
      active="menu_tubularheat"
      wa="a quotation for a tubular heat exchanger"
    >
      <Product
        name="Tubular heat exchangers"
        category="Tubular heat exchanger"
        intro="Tube-in-tube and shell-and-tube heat exchangers for products that would block a plate exchanger, and skid-mounted tubular pasteurizers and heaters for juice, milk and liquid egg from 250 LPH."
        photo={["assets/img/tubular/tubular.jpg", 500, 281, "Tubular pasteurizer with tube banks and holding tubes on a stainless-steel skid"]}
        facts={[["Types", "Tube-in-tube, shell and tube"], ["Skid units", "From 250 LPH"], ["Material", "SS 304, SS 316, carbon steel"], ["Control", "PID or PLC"]]}
        range={{
          title: "Two kinds of exchanger",
          table: {
            head: ["Type", "Used for", "Construction"],
            rows: [
              ["Tube-in-tube", "Concentrates, pulps, juices with fibre, liquid egg; process heating and cooling", "SS 304 or SS 316, corrugated tubes"],
              ["Shell and tube", "Evaporation plants, refrigeration, process heating and cooling; hygienic versions for food and dairy", "SS 304, SS 316 or carbon steel"],
            ],
          },
        }}
        stories={[
          {
            title: "How it works",
            text: [
              "The product passes through tubes while the heating or cooling medium flows around them. The channels are wide with no contact points, so the exchanger handles products that would block the narrow gaps of a plate exchanger.",
              "In a tube-in-tube exchanger, corrugated tubes keep the product turbulent for good heat transfer, and the turbulence also helps the cleaning solution scrub the surface during CIP. A shell-and-tube exchanger puts a bundle of tubes inside a shell: heavy-duty, built for continuous operation, and easy to inspect.",
            ],
          },
          {
            title: "Skid-mounted pasteurizers and heaters",
            img: ["assets/img/projects/LiquidEggProcessing/TubularPasteuriser.jpg", 600, 337, "Tubular pasteurizer with tube banks"],
            text: [
              "For juice, milk and liquid egg we build complete tubular pasteurizers and heaters on a skid, from 250 LPH. Tube banks and holding tubes come mounted and piped, ready to connect.",
              "Steam is controlled automatically through a PID controller or a PLC, so the product holds its temperature. Watch the outlet temperature: if more steam is needed to hold it, the tubes need cleaning.",
            ],
          },
          {
            title: "Tubular or plate?",
            text: [
              "Thin, clean liquids are usually handled most economically on plates. Concentrates, pulps and products with fibre or particles are the reason to choose tubular.",
              "Tube-in-tube suits viscous food products and pasteurising; shell-and-tube suits large utility and process duties. Send us the product, how thick it is, the flow and the temperatures, and we will recommend one.",
            ],
            cta: ["Ask us which one", "contact.html"],
          },
        ]}
        specs={[
          ["Tube-in-tube", "Heating and cooling of high-viscosity liquids, pulps and juices; corrugated tubes; SS 304 or SS 316"],
          ["Shell and tube", "Heating and cooling, evaporation and refrigeration; SS 304, SS 316, other suitable materials or carbon steel; customised to the process"],
          ["Skid units", "From 250 LPH; juice heating, milk heating, liquid egg processing"],
          ["Heating", "Automatic steam control"],
          ["Control", "PID or PLC"],
          ["Cleaning", "CIP"],
        ]}
        faq={[
          ["When should I choose tubular over a plate exchanger?", "When the product is thick or carries pulp, fibre or particles that would block the narrow gaps between plates, such as concentrates, fruit pulp or liquid egg."],
          ["Can shell-and-tube exchangers be built in carbon steel?", "Yes, for utility and industrial duties. Product-contact units are built in SS 304 or SS 316."],
        ]}
        files={[["Plate and tubular heat exchangers", "downloads/PHE.pdf", "854 KB"]]}
        related={[
          ["Plate heat exchangers", "plateheat.html"],
          ["HTST pasteurizers", "pasteurisers.html"],
          ["Liquid egg plant", "LiquidEggProcessing.html"],
        ]}
      />
    </Site>
  );
}
