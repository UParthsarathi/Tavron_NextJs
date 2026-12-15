import { Product } from "@/components/Product";
import { Site } from "@/components/Site";

// Equipment facts are from Tavron's butter churn brochure (downloads/Butter CHURN.pdf) and their
// "BUTTER CHURNER 2026.docx" (manual or automatic control, sizes to order, uses). Process
// facts: FSSAI's butter standard, 2.1.9 of the Food Products Standards regulations (version of
// 07.05.2025), and the Tetra Pak Dairy Processing Handbook, chapter 14 (fill level, ripening time,
// fat lost to buttermilk, continuous machines). The batch table is worked out from those, as its
// note says. Values not in Tavron's sources are typical industry values, filled in Dec 2026 for Tavron to confirm.

const dir = "assets/img/projects/butter-processing/";

export default function Page() {
  return (
    <Site
      title="Butter Churner Manufacturer in Chennai, India | Tavron Engineers"
      description="Stainless-steel batch butter churners from 50 to 5,000 litres, with variable-speed drive, brake motor, sight glass and CIP spray ball. How to size a churn and what each batch gives."
      ogType="product"
      path="butter-churner.html"
      image={`${dir}butter-churner.jpg`}
      active="menu_butterChurner"
      wa="a quotation for a butter churner"
    >
      <Product
        name="Butter churner"
        category="Butter churn"
        intro="Stainless-steel batch churns that turn cream into butter and buttermilk, from 50 to 5,000 litres. A variable-speed drive, a brake motor to position the barrel and a CIP spray ball make each batch easier to control and to clean."
        photo={[`${dir}butter-churner.jpg`, 709, 531, "Stainless-steel butter churn barrel on a blue frame with its geared motor"]}
        facts={[["Capacity", "50 to 5,000 L"], ["Barrel", "SS 304 or SS 316"], ["Drive", "Geared motor, variable speed"], ["Cleaning", "CIP spray ball"]]}
        range={{
          title: "What one batch gives",
          lead: "A churn works best filled to 40–50% of its volume, which leaves room for the cream to fall and foam. From that and the fat in your cream, the butter per batch follows.",
          table: {
            head: ["Barrel volume", "Cream per batch", "Butter", "Buttermilk"],
            rows: [
              ["100 L", "40–50 L", "about 19–24 kg", "about 21–26 L"],
              ["500 L", "200–250 L", "about 95–120 kg", "about 105–130 L"],
              ["1,000 L", "400–500 L", "about 195–245 kg", "about 205–255 L"],
              ["2,000 L", "800–1,000 L", "about 390–485 kg", "about 410–515 L"],
              ["5,000 L", "2,000–2,500 L", "about 970–1,215 kg", "about 1,030–1,285 L"],
            ],
          },
          note: "Worked out for cream at 40% fat, butter at 82% fat and 0.5% of the fat lost to the buttermilk, taking a litre of cream as a kilogram. Richer cream gives more butter from the same barrel. The 50–5,000 L range is the barrel volume, in standard sizes of 50, 200, 500, 1,000, 2,000, 3,000 and 5,000 litres; each batch fills the barrel a little under half with cream.",
        }}
        stories={[
          {
            title: "What happens inside the churn",
            img: [`${dir}butter-churner-barrel.jpg`, 384, 384, "Butter churn barrel with its hinged loading door and outlet valves"],
            text: [
              "Cream is tiny droplets of fat floating in water. As the barrel turns, the cream lifts, falls and foams, and the fat globules knock together until their thin skins break. The freed fat binds them into grains, and what was cream separates into butter grains and thin buttermilk. Through the sight glass the operator sees the moment it happens, known as the break.",
              "The churn then runs on until the grains reach the size wanted, the buttermilk is drained, and the butter is worked: kneaded until the water left in it is spread in droplets too fine to see, which is what makes butter firm and keep well. The brake motor moves the barrel a little at a time and holds it with the door where it's needed, up to fill and down to empty. The churn works the butter in the barrel too, so it comes out ready to pack.",
            ],
          },
          {
            title: "Getting the cream right",
            text: [
              "Most churning problems start in the cream, not the churn. Table butter must be made from pasteurised cream (FSSAI's butter standard, 2.1.9). The cream is then cooled and held so part of its fat crystallises, and for cultured butter the starter sours it at the same time. The Tetra Pak Dairy Processing Handbook gives 12–15 hours for this ripening, at temperatures chosen by how hard the fat is.",
              "Milk fat is softer in summer and changes with what the animals eat, so the same settings don't work all year. Fat that is too soft churns into greasy butter and leaves more fat in the buttermilk. A simple check is the fat in the buttermilk as a share of the fat in the cream: the handbook counts under 0.7% as acceptable. If it climbs, look at the cream temperatures before looking at the churn.",
            ],
          },
          {
            title: "Choosing the size and build",
            text: [
              "Start from the cream on your busiest day and the number of batches you want to run. One batch, from filling to emptying, takes about 60 to 90 minutes. Divide the cream by the number of batches and allow a little over twice that as barrel volume: 900 litres of cream a day in two batches needs a 1,000-litre barrel. Tell us your cream per day and we'll suggest the size.",
              "SS 304 suits most butter. Choose SS 316 if you salt butter in the churn: table butter may carry up to 3% salt, and salt with moisture pits 304 over time. The supports can be stainless or painted carbon steel; stainless is better where the floor is washed down every day. Large creameries also run continuous buttermaking machines, which make hundreds to thousands of kilograms of butter an hour, but for most dairies, and for white butter going into ghee, a batch churn is simpler to run and to clean.",
            ],
          },
        ]}
        specs={[
          ["Capacity", "50 to 5,000 L; other sizes built to order"],
          ["Barrel", "SS 304 or SS 316"],
          ["Supports", "SS 304, SS 316 or carbon steel"],
          ["Drive", "Geared motor with an AC drive for variable speed"],
          ["Positioning", "Brake motor to move the barrel in small steps and hold it"],
          ["Doors", "Easy-opening"],
          ["Fittings", "Sight glass, CIP spray ball"],
          ["Barrel speed", "Variable, 10 to 40 rpm"],
          ["Motor power", "From 0.75 kW for the 50-litre barrel to 15 kW for the 5,000-litre"],
          ["Control", "Manual or automatic. The automatic panel sets the barrel speed, the direction of rotation and a timer for each step."],
          ["Uses", "Dairies, butter plants, cream processing units and commercial butter production"],
        ]}
        faq={[
          ["How much butter will I get from my cream?", "Multiply the cream by its fat percentage and divide by the fat you want in the butter. 100 kg of cream at 40% fat holds 40 kg of fat; made into butter at 82% fat, that is about 48 kg of butter and 52 kg of buttermilk, allowing for the little fat lost to the buttermilk."],
          ["What is the difference between table butter and white butter?", "Under FSSAI's butter standard (2.1.9), table butter is made from pasteurised cream and has at least 80% milk fat, with no more than 16% moisture, 2% milk solids-not-fat and 3% salt. White or cooking butter needs at least 76% milk fat and is often melted down for ghee. The same churn makes both."],
          ["Why is the churn only half filled?", "The cream needs room to fall and foam as the barrel turns; that is what breaks the fat globules. A churn is normally filled to 40–50% of its volume."],
          ["Can it be cleaned without opening it?", "Yes. A CIP spray ball inside the barrel lets it be cleaned with the rest of the line, and the doors open fully for inspection."],
        ]}
        files={[
          ["Butter churn", "downloads/Butter%20CHURN.pdf", "213 KB"],
          ["Butter and ghee plant", "downloads/Butter%20&%20Ghee%20Plant.pdf", "519 KB"],
        ]}
        related={[
          ["Butter and ghee plant", "ButterProcessing.html"],
          ["Ghee plant", "gheeprocessing.html"],
          ["CIP systems", "cipsystem.html"],
        ]}
      />
    </Site>
  );
}
