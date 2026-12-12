import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

const dir = "assets/img/evp/";

export default function Page() {
  return (
    <Site
      title={"Falling Film & Multiple Effect Evaporator Manufacturer | Tavron Engineers"}
      description="Falling film, rising film and forced circulation evaporators, single or multiple effect, with TVR, designed, built, erected and commissioned by Tavron."
      ogType="product"
      path="evaporators.html"
      image={`${dir}forced-circulation-evaporator.jpg`}
      active="menu_evaporators"
      wa="to discuss an evaporator"
    >
      <Product
        name="Evaporators"
        category="Evaporator"
        intro="Falling film, rising film and forced circulation evaporators, single or multiple effect, that concentrate milk, whey, fruit pulp and other liquids under vacuum. We design, build, erect and commission each one."
        photo={[`${dir}forced-circulation-evaporator.jpg`, 600, 676, "Rendering of a forced circulation evaporator on a multi-level structure"]}
        facts={[["Types", "Falling film, rising film, forced"], ["Effects", "Single or multiple"], ["Recompression", "TVR; MVR optional"], ["Control", "PLC and SCADA"]]}
        range={{
          title: "What an evaporator is made of",
          table: {
            head: ["Part", "What it does", "Construction"],
            rows: [
              ["Calandria", "The heating surface. Designed for uniform wetting; multi-pass for food duty, finished to hygienic standard", "Tubes A 319 or ASTM A 249; shell SS 304, SS 316 or carbon steel"],
              ["Pre-heaters", "Straight tubes that warm the incoming product with calandria vapour", "SS 304 or SS 316"],
              ["Vapour separator", "Separates vapour from the concentrate, designed to avoid carry-over", "SS 304 or SS 316"],
              ["Thermal vapour recompressor", "Recompresses vapour with motive steam so it heats the next effect again", "Single or multiple nozzles; SS 304, SS 316 or carbon steel"],
            ],
          },
        }}
        stories={[
          {
            title: "What evaporation does",
            img: [`${dir}Advantages-of-Evaporation.jpg`, 600, 338, "Rendering of an evaporator plant on a steel structure"],
            text: [
              "An evaporator removes water from a solution. That gives the product microbial stability, slows chemical reactions in it, and cuts the cost of transporting and storing it. Concentrating before drying is also the usual way to make milk and whey powder.",
              "Running under vacuum lowers the boiling temperature, so heat-sensitive products such as milk are concentrated without damage. A multiple-effect evaporator runs a series of effects between the steam supply and the condenser, so each kilogram of steam removes more water.",
            ],
          },
          {
            title: "Run automatically, cleaned in place",
            img: [`${dir}Evaporator-Plant.jpg`, 700, 394, "SCADA screen of an evaporator plant"],
            text: [
              "The evaporator runs continuously from PLC and SCADA, in a compact design that needs only a low building. It is cleaned in place at the end of each run, before deposits harden on the tubes; scale builds up fastest where the product is most concentrated.",
              "Watch the steam use and the outgoing concentration. If more steam is needed to reach the same concentration, the heating surfaces need cleaning.",
            ],
          },
          {
            title: "Choosing the design",
            text: [
              "Products that stay free-flowing as they concentrate suit falling film. Products that become very thick or tend to scale, such as fruit pulp, suit forced circulation, which pumps the product through the tubes.",
              "The solids going in and coming out set how much water must be removed, and so the size. More effects use less steam but cost more to build, so the steam price and running hours decide the balance. Send us the product, the feed rate and the solids, and we will propose a design.",
            ],
            cta: ["Talk to us about your product", "contact.html"],
          },
        ]}
        specs={[
          ["Types", "Falling film, rising film, forced circulation, or falling film and forced circulation combined"],
          ["Effects", "Single or multiple"],
          ["Vapour recompression", "TVR with single or multiple nozzles; MVR optional"],
          ["Operation", "Continuous, under vacuum"],
          ["Material", "SS 304 or SS 316"],
          ["Calandria tubes", "A 319 or ASTM A 249"],
          ["Calandria shell", "SS 304, SS 316 or carbon steel"],
          ["Calandria passes", "Single or multi-pass"],
          ["Control", "Automatic, PLC and SCADA"],
          ["Cleaning", "CIP"],
          ["Products", "Milk, whey, fruit pulp and other liquids"],
        ]}
        faq={[
          ["Falling film or forced circulation?", "Falling film suits products that stay free-flowing as they concentrate. Forced circulation suits products that become very thick or tend to scale, such as fruit pulp."],
          ["What does a TVR do?", "It uses motive steam to compress part of the vapour so it can heat the next effect again, saving steam."],
          ["Do you install and commission the evaporator?", "Yes. We design, manufacture, erect and commission each evaporator."],
        ]}
        files={[
          ["Evaporator", "downloads/Evaporator.pdf", "541 KB"],
          ["Forced circulation evaporator", "downloads/Evaporator%20Force%20Circulation.pdf", "161 KB"],
          ["Fruit pulp forced circulation evaporator", "downloads/Fruits%20pulp%20forced%20circulation%20evaporator.pdf", "203 KB"],
          ["Evaporator and spray dryer", "downloads/EvaporatorSprayDryer.pdf", "11.1 MB"],
        ]}
        related={[
          ["Spray dryers", "spray.html"],
          ["Milk powder plant", "milkpowder.html"],
          ["Whey processing plant", "whey.html"],
        ]}
      />
    </Site>
  );
}
