import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title="Ribbon Blender Manufacturer in Chennai, India | Tavron Engineers"
      description="SS 304 / SS 316 ribbon blenders from 50 L for powder-to-powder and liquid-to-powder blending, jacketed or non-jacketed, with AC drive and PLC control."
      ogType="product"
      path="blenders.html"
      image="assets/img/blenders/RibbonBlender.jpg"
      active="menu_blenders"
      wa="a quotation for a ribbon blender"
    >
      <Product
        name="Ribbon blenders"
        category="Ribbon blender"
        intro="Ribbon blenders from 50 L that blend powder with powder, or spray a liquid into powder. Jacketed or plain, with an AC drive and PLC control."
        photo={["assets/img/blenders/RibbonBlender.jpg", 600, 414, "Horizontal ribbon blender with geared motor drive"]}
        facts={[["Capacity", "From 50 L"], ["Material", "SS 304 or SS 316"], ["Blending", "Powder or liquid into powder"], ["Control", "PLC"]]}
        stories={[
          {
            title: "How a ribbon blender works",
            text: [
              "A ribbon blender is a U-shaped trough with a shaft carrying two helical ribbons. The outer ribbon moves material one way along the trough and the inner ribbon moves it back, so the whole batch turns over and blends evenly.",
              "A conventional, limpet or dimple jacket around the trough can heat or cool the batch while it blends. We calculate the torque the blend needs and size the drive to it, and temperature and load cell transmitters feed a PLC so each batch is weighed and watched.",
            ],
          },
          {
            title: "Choosing a blender",
            text: [
              "Size the blender for the working volume of your largest batch. Adding a liquid to powder needs the right spray arrangement and a drive sized for the heavier load, and a batch that must be heated or cooled needs a jacket.",
              "Clean the trough and ribbons between products to avoid carry-over, and check the shaft seals and drive regularly. Tell us the products, their densities and the batch size, and we will recommend a blender.",
            ],
            cta: ["Ask us to size it", "contact.html"],
          },
        ]}
        specs={[
          ["Capacity", "From 50 L"],
          ["Blending", "Powder to powder, or liquid to powder"],
          ["Material", "SS 304 or SS 316"],
          ["Jacket", "None, conventional, limpet or dimple"],
          ["Drive", "Sized for the calculated torque, with AC drive"],
          ["Instruments", "Temperature transmitter, load cell transmitter"],
          ["Control", "PLC"],
        ]}
        faq={[
          ["Can it add a liquid to powder?", "Yes, it blends powder to powder or liquid to powder."],
          ["Can the blender heat or cool?", "Yes, with a conventional, limpet or dimple jacket."],
          ["What do you need from me for a quotation?", "The products and their densities, the batch size, whether a liquid is added, and whether the blend needs heating or cooling."],
        ]}
        files={[["Ribbon blender", "downloads/Ribbon%20Blender.pdf", "384 KB"]]}
        related={[
          ["Dimple jacket tanks", "dimpleJacket.html"],
          ["Spray dryers", "spray.html"],
          ["Milk powder plant", "milkpowder.html"],
        ]}
      />
    </Site>
  );
}
