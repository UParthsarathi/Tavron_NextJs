import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts: Tavron's "COLD ROOM & FREEZING ROOM 2026.docx" (PUF insulated panels,
// refrigeration, temperature monitoring and control, even air circulation, insulated doors,
// hygienic interiors, digital controllers, automatic defrost, custom sizes, uses), the company
// profile (cold store systems; cold rooms to store milk) and the Refrigeration page (positive and
// negative temperature rooms, ice cream hardening chambers). The photo is the cold store room in the
// Refrigeration brochure. Temperatures: FSSAI, Schedule 4 of the licensing regulations (high-risk
// chilled food at 5 °C or below, frozen food at −18 °C or below) and its frozen fish and vegetable
// standards (−18 °C or lower); ice cream: Goff and Hartel, Ice Cream technology e-book, University of
// Guelph (blast freezing at −30 to −40 °C; stable below about −25 °C).
// Values not in Tavron's sources are typical industry values, filled in Dec 2026 for Tavron to confirm.

const dir = "assets/img/refrigeration/";

export default function Page() {
  return (
    <Site
      title="Cold Room & Freezing Room Manufacturer in Chennai, India | Tavron Engineers"
      description="Cold rooms, freezer rooms and ice cream hardening rooms with PUF insulated panels, insulated doors, digital temperature control and automatic defrost. Which temperature each product needs."
      ogType="product"
      path="cold-room.html"
      image={`${dir}cold-store-room.jpg`}
      active="menu_coldRoom"
      wa="a quotation for a cold room"
    >
      <Product
        name="Cold room"
        title="Cold rooms and freezing rooms"
        category="Cold room"
        intro="Insulated rooms that hold milk, dairy products, ice cream and other foods at the temperature each needs: chill rooms above 0 °C, freezer rooms and ice cream hardening rooms below it. PUF panels, insulated doors, digital control and automatic defrost."
        photo={[`${dir}cold-store-room.jpg`, 978, 539, "Cold store rooms built from insulated panels, with three insulated doors"]}
        facts={[["Panels", "PUF insulated"], ["Rooms", "Chill, freezer, hardening"], ["Control", "Digital controllers"], ["Defrost", "Automatic"]]}
        range={{
          title: "Which room for which product",
          lead: "The product decides the room. Food safety rules set the warmest a chilled or frozen food may be held; ice cream needs colder still to keep its texture.",
          table: {
            head: ["Room", "Hold at", "For"],
            rows: [
              ["Chill room", "5 °C or colder", "Milk, dairy products and other chilled foods (FSSAI)"],
              ["Freezer room", "−18 °C or colder", "Frozen foods, such as frozen fish and vegetables (FSSAI)"],
              ["Ice cream store", "About −25 °C or colder", "Ice cream kept for long periods without its ice crystals growing (University of Guelph)"],
              ["Hardening room", "−30 to −40 °C", "Freezing packed ice cream hard after filling (University of Guelph)"],
            ],
          },
          note: "FSSAI: Schedule 4 of the licensing regulations and its frozen food standards. Ice cream: Goff and Hartel, Ice Cream technology e-book, University of Guelph. We use 60–80 mm PUF panels for chill rooms and 100–150 mm for freezer and hardening rooms.",
        }}
        stories={[
          {
            title: "Panels, doors and interiors",
            text: [
              "Our rooms are built from PUF insulated panels for the walls and ceiling. Heavy-duty insulated doors close tightly, and the interiors are smooth and hygienic, so the room can be washed down. Each room is made to the size and layout the store needs.",
              "The colder the room, the more insulation it needs, because heat comes in faster across a bigger temperature difference. Panels come with pre-painted GI or stainless-steel skins, and doors are hinged or sliding insulated doors, with heated frames on freezer rooms.",
            ],
          },
          {
            title: "Cooling and defrost",
            text: [
              "Air coolers inside the room circulate cold air evenly, so every shelf and pallet is held at the same temperature. The refrigeration runs on Freon or ammonia, or on chilled glycol from a central system, and digital controllers hold the set temperature.",
              "Below 0 °C, moisture from the air builds up as frost on the cooler's coil, cutting the airflow. Our freezer and hardening rooms defrost the coil automatically, on a cycle, so the room keeps its temperature without anyone having to clear the ice. We use electric defrost as standard, and hot-gas defrost on larger plants.",
            ],
          },
          {
            title: "Sizing a cold room",
            text: [
              "A cold room is sized for how much product comes in each day and how warm it arrives, as well as how much it stores. Product that arrives warm and must be brought down, and doors that open often, add far more load than storage alone. Tell us the products, the daily quantity in and out, the arrival temperature and the room temperature, and we will size the room and its refrigeration.",
              "Temperature monitoring with recorded readings and alarms shows that products were held at the right temperature, which matters for chilled and frozen foods under FSSAI. With our refrigeration automation, every room can be watched from one SCADA screen.",
            ],
          },
        ]}
        specs={[
          ["Panels", "PUF insulated panels; 60–80 mm for chill rooms, 100–150 mm for freezer rooms"],
          ["Doors", "Heavy-duty insulated doors"],
          ["Interior", "Hygienic, easy to clean"],
          ["Rooms", "Chill rooms, freezer rooms, ice cream hardening rooms"],
          ["Refrigeration", "Freon, ammonia or chilled glycol"],
          ["Air circulation", "Even, by air coolers"],
          ["Control", "Digital temperature controllers, monitoring and alarms"],
          ["Defrost", "Automatic"],
          ["Size", "Built to order"],
          ["Uses", "Dairy and milk processing, food and beverage, ice cream and frozen food, meat, fish and poultry, pharmaceuticals, fruit and vegetables, frozen product processing"],
        ]}
        faq={[
          ["What temperature should a milk cold room be?", "5 °C or colder, the limit FSSAI sets for chilled high-risk foods."],
          ["What temperature should a freezer room be?", "−18 °C or colder for frozen foods (FSSAI). Ice cream keeps best for long periods at about −25 °C or colder."],
          ["Why does a freezer room need defrost?", "Moisture in the air freezes on the cooling coil and blocks the airflow. Automatic defrost clears it on a cycle."],
        ]}
        files={[["Refrigeration equipment", "downloads/Refrigeration.pdf", "891 KB"]]}
        related={[
          ["Refrigeration systems", "RefrigerationEquipments.html"],
          ["Glycol systems", "glycol-system.html"],
          ["Refrigeration automation", "refrigeration-automation.html"],
          ["Ice cream plants", "IcecreamProcessing.html"],
        ]}
      />
    </Site>
  );
}
