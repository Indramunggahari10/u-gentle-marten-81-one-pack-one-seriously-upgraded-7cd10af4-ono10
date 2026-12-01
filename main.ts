import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pack, One Seriously Upgraded Bowl.
// The recipe text below is the whole entry: exactly one pack of instant
// noodles, upgraded with a kimchi-brine tahini cream, garlic-crisped tofu,
// a jammy egg, and crunchy toppings. 979 characters (1-1000 gate).
const recipe = `2AM FINE-DINING PACK
One pack instant noodles, 400 ml water, half the sachet. Broth: 1 tbsp tahini, 1 tbsp kimchi brine, 1 tsp soy, 1 tsp sesame oil. Protein: 80 g firm tofu, cubed, tossed in 1 tsp soy. Veg: 40 g mushrooms; 30 g spinach. Egg: 1 large. Toppings: 1 tsp chilli crisp, 1 tbsp spring onion, 1 tsp sesame.
1. Boil the egg 6.5 min, cool, peel, halve.
2. Fry tofu in 1 tsp oil on high 3 min until crisp, then 1 crushed garlic clove 30 sec; set aside.
3. Boil 400 ml water; add noodles and half the sachet; simmer 2 min.
4. Mushrooms 1 min, then spinach 30 sec.
5. Whisk tahini, brine, soy, sesame oil with 3 tbsp hot broth in your bowl; pour noodles in.
6. Top with tofu, chilli crisp, spring onion, sesame; rest egg halves yolk-down to melt into the cream.
Variations: swap tofu for 80 g sausage, fried the same way; swap spinach for 30 g peas.
Tips: whisk the cream off the heat or it splits; half the sachet only or salt drowns the tang; eat at once or it goes soggy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
// Gate self-check: the competition gate requires 1-1000 characters.
// Fail loudly instead of silently writing an invalid entry.
const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt would be ${chars} characters, outside the 1-1000 gate`);
}
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
