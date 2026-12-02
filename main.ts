// One Pack, One Seriously Upgraded Bowl
// Writes a complete upgraded instant-noodle recipe to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const RECIPE = `MISO-BUTTER NOODLE BOWL (one pack).

BROTH (1 pack noodles + seasoning): 1 tsp white miso, 1 tsp soy sauce, 1/2 tsp sesame oil, 1/4 tsp chilli flakes, 1 tsp butter.
PROTEIN: 1 chicken thigh (150 g), sliced thin.
VEGETABLES: 1 spring onion, sliced; 40 g spinach; 1/2 carrot, julienned.
EGG: 1 large egg.
TOPPINGS: 1 tsp toasted sesame seeds; 1/2 sheet nori, torn.

1. Boil 500 ml water; stir in miso, soy, sesame oil, chilli.
2. Add chicken; simmer 3 min on medium heat.
3. Add noodles and seasoning; cook 2 min, stirring.
4. Add spinach and carrot; cook 1 min.
5. Crack in the egg, cover, cook 1 min on low heat — yolk runny.
6. Off heat, stir in butter; top with onion, sesame, nori.

VARIATIONS: (1) Spicy peanut — 1 tbsp peanut butter instead of butter, extra chilli. (2) Veggie — 100 g tofu and mushrooms instead of chicken.
TIPS: (1) Cook noodles 30 sec short of packet time; they finish in the broth. (2) Butter last, off heat, so it stays glossy. (3) Eat in 5 min — noodles drink the broth.`;

function clearOutputDir(dir: string): void {
  // Never remove the output directory itself: the grader mounts it as a
  // bind mount and removing it throws EBUSY. Clear only its children.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry text must not be empty or whitespace only");
  }
  if (text.length > 1000) {
    throw new Error(`entry text is ${text.length} characters, over the 1000 limit`);
  }
  if (text.length < 1) {
    throw new Error("entry text must be at least 1 character");
  }
}

clearOutputDir(OUTPUT_DIR);
validate(RECIPE);
writeFileSync(OUTPUT_FILE, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${OUTPUT_FILE}`);
