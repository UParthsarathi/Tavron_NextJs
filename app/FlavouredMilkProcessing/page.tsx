import { Plant, photos } from "@/components/Plant";
import { Site } from "@/components/Site";

const dir = "assets/img/projects/FlavouredMilkPro/";

export default function Page() {
  return (
    <Site
      title={"Flavoured Milk Plant Manufacturer | Retort & Aseptic | Tavron Engineers"}
      description="Flavoured milk plants from 500 L a day, batch or HTST, with retort sterilisation for glass or PET bottles or aseptic long shelf-life packing."
      path="FlavouredMilkProcessing.html"
      image="assets/img/projects/FlavouredMilkPro/flamilkpro5b.jpg"
      active="menu_flavouredmilk"
      wa="to discuss a flavoured milk plant"
    >
      <Plant
        crumb="Flavoured milk"
        title="Flavoured milk plants"
        intro="From 500 litres a day to the capacity you need: batch or HTST processing, with retort sterilisation for glass or PET bottles or aseptic packing for long shelf life."
        facts={[
          ["Capacity", "From 500 L a day"],
          ["Process", "Batch or HTST"],
          ["Packing", "Retort bottles, or aseptic"],
          ["Automation", "PLC optional"],
        ]}
        photo={[`${dir}flamilkpro5b.jpg`, 700, 525, "HTST pasteurizer skid in a flavoured milk plant"]}
        equipment={[
          { name: "Mixing tank", text: "Insulated, 2,000 to 10,000 L, with a geared agitator.", href: "tanks.html" },
          { name: "Multi-purpose vat", text: "For small plants: LPG or diesel fired, from 60 L.", href: "KhovaProcessing.html", img: [`${dir}Multi%20Purpose%20Vat.jpg`, 367, 680, "Fired multi-purpose vat"] },
          { name: "HTST pasteuriser", text: "50 to 30,000 LPH, manual or automatic.", href: "pasteurisers.html", img: [`${dir}flamilkpro5b.jpg`, 700, 525, "HTST pasteurizer skid in a flavoured milk plant"] },
          { name: "Plate heat exchanger", text: "Inside the HTST pasteuriser.", href: "plateheat.html", img: [`${dir}flamilkpro3b.jpg`, 700, 773, "Plate heat exchanger in a flavoured milk plant"] },
          { name: "Bottle sterilizer", text: "Steam and water spray retort for glass or PET bottles, 600 to 3,000 bottles a batch, under PLC.", href: "bsterilizer.html", img: [`${dir}sterlizer.png`, 301, 327, "Bottle sterilizer"] },
          { name: "Controls", text: "PLC and HMI panel, flow-meter control of the water recirculation, PID steam control valves.", href: "automation.html", img: [`${dir}Delta%20HMI%20Screen.jpg`, 368, 406, "PLC and HMI control panel screen"] },
          { name: "Pumps", text: "SS centrifugal pumps.", href: "pumps.html", img: photos.pumps },
          { name: "CIP unit", text: "Cleans the line in place.", href: "cipsystem.html", img: [`${dir}flamilkpro2b.jpg`, 700, 394, "CIP system in a flavoured milk plant"] },
        ]}
        specs={[
          ["Capacity", "From 500 L a day"],
          ["Process", "Batch or HTST"],
          ["HTST pasteuriser", "50 to 30,000 LPH, manual or automatic"],
          ["Mixing tanks", "2,000 to 10,000 L, insulated"],
          ["Small plants", "Fired multi-purpose vat, from 60 L"],
          ["Retort packing", "Glass or PET bottles, 600 to 3,000 bottles a batch"],
          ["Long shelf life", <>{"Aseptic processing. "}<a href="downloads/ASEPTIC-PROCESSING.pdf" target="_blank" rel="noopener">Brochure</a></>],
          ["Control", "PLC and HMI, optional"],
        ]}
        also={[
          ["Liquid milk", "milkprocessing.html"],
          ["Curd and yogurt", "CurdYogurtProcessing.html"],
          ["Ice cream", "IcecreamProcessing.html"],
        ]}
        faq={[
          ["What's the smallest flavoured milk plant you build?", "From 500 litres a day, up to the capacity you need."],
          ["Batch or HTST?", "Small plants heat the milk in a multi-purpose vat, fired by LPG or diesel; larger ones use an HTST pasteurizer from 50 to 30,000 litres an hour."],
          ["Retort or aseptic?", "Retort sterilises filled glass or PET bottles in a steam and water spray sterilizer, 600 to 3,000 bottles a batch. Aseptic processing suits long shelf-life packs."],
          ["How is the sterilizer controlled?", "PLC and HMI, with flow-meter control of the water recirculation and PID steam control valves."],
          ["What is the plant made of?", "SS 304 and SS 316, to a hygienic design, and CIP cleanable."],
          ["What do you need from me for a quote?", "How much milk a day, in litres; your packs, glass or PET bottles, or aseptic; and the site, with its building, space and utilities. We come back with a scheme and a budget."],
        ]}
        close={{
          title: "Planning a flavoured milk plant?",
          ask: "how much milk you handle a day, your packs (glass or PET bottles, or aseptic) and your site",
          files: [
            ["Flavoured milk plant brochure", "downloads/Flavour%20Milk%20Plant.pdf", "572 KB"],
            ["Sterilizer", "downloads/Sterlizer.pdf", "463 KB"],
            ["Liquid milk plants", "milkprocessing.html"],
          ],
        }}
        wa="to discuss a flavoured milk plant"
      />
    </Site>
  );
}
