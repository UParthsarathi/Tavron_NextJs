import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

export default function Page() {
  return (
    <Site
      title="Khova Pan Manufacturer in Chennai, India | Tavron Engineers"
      description="Steam-operated SS 304 khova pans from 120 L for khova, ghee, basundi, milk sweets and milk or food heating."
      ogType="product"
      path="KhovaProcessing.html"
      image="assets/img/projects/khova/khova3b.jpg"
      wa="a quotation for a khova pan"
    >
      <Product
        name="Khova pans"
        category="Khova pan"
        intro="Steam-heated stainless-steel pans from 120 L for khova, ghee, basundi and milk sweets, and for heating milk or food. Where there is no steam, a fired multi-purpose vat does the same work."
        photo={["assets/img/projects/khova/khova3b.jpg", 350, 317, "Stainless-steel khova pan on a stand with thermometers"]}
        facts={[["Khova pan", "From 120 L"], ["Material", "SS 304"], ["Heating", "Steam"], ["Fired vat", "From 60 L"]]}
        stories={[
          {
            title: "What a khova pan does",
            text: [
              "Khova is made by heating milk in an open pan and stirring it until most of the water has gone. A khova pan does this in a stainless-steel vessel heated by steam, so the milk heats evenly without burning on, and a thermometer on the pan lets the operator watch the temperature.",
              "The same pan makes ghee, basundi and other milk sweets, and heats milk or food. Clean it after each batch while it is still warm, before residue hardens.",
            ],
          },
          {
            title: "Without steam: the multi-purpose vat",
            img: ["assets/img/projects/FlavouredMilkPro/Multi%20Purpose%20Vat.jpg", 367, 680, "Multi-purpose vat"],
            text: [
              "If your plant has a boiler, the steam-heated khova pan is the natural choice. Without steam, the multi-purpose vat makes the same products, heated by its own LPG or diesel burner.",
              "Vats start from 60 L, in SS 304 or SS 316. Tell us the product, the batch size and whether you have steam, and we will recommend a pan or a vat.",
            ],
            cta: ["Ask us which one", "contact.html"],
          },
        ]}
        specs={[
          ["Khova pan capacity", "From 120 L"],
          ["Khova pan material", "SS 304"],
          ["Khova pan heating", "Steam"],
          ["Instruments", "Thermometer"],
          ["Multi-purpose vat capacity", "From 60 L"],
          ["Multi-purpose vat material", "SS 304 or SS 316"],
          ["Multi-purpose vat heating", "LPG or diesel fired"],
          ["Products", "Khova, ghee, basundi, milk sweets, milk and food heating"],
        ]}
        faq={[
          ["What can I make in a khova pan?", "Khova, ghee, basundi and milk sweets, and it can heat milk or food."],
          ["What if I don't have steam?", "Choose the multi-purpose vat, fired by LPG or diesel, from 60 L."],
        ]}
        files={[
          ["Khova pan", "downloads/Khova%20Pan.pdf", "298 KB"],
          ["Multi-purpose vat", "downloads/Multi%20Purpose%20Machine.pdf", "349 KB"],
        ]}
        related={[
          ["Butter and ghee plant", "ButterProcessing.html"],
          ["Flavoured milk plant", "FlavouredMilkProcessing.html"],
        ]}
      />
    </Site>
  );
}
