// Gochujang-Honey Fried Rice with Charred Corn, Crispy Chicken and Salted-Egg Yolk Dust
// Writes one complete recipe (880-980 chars) to /output/entry.txt. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Gochujang-Honey Fried Rice with Charred Corn, Crispy Chicken and Yolk Dust

Serves 2 — whisk 1 tbsp gochujang, 1 tbsp honey, 1 tbsp soy sauce, 1 tsp sesame oil and 1 tsp rice vinegar for the glaze.

Heat a dry wok on high heat 1 minute, char 1/2 cup sweetcorn 2 minutes till charred; set aside. Fry 150g diced chicken thigh in 1 tbsp oil on high heat 3 minutes till crisp. Add 3 garlic cloves and 1 tbsp grated ginger, 30 seconds, push aside, scramble 2 eggs 40 seconds. Add 2 cups cold day-old rice, corn and 1/2 cup peas; toss on high heat 2 minutes. Add the glaze, toss, press flat, leave untouched 90 seconds for a golden crust. Fold in 2 spring onions, snow 1 grated salted egg yolk on top.

Variations: (1) 150g prawns instead of chicken, last 2 minutes; (2) vegetarian: 150g halloumi cubes plus 1 tbsp kimchi.

Tip 1: cold day-old rice keeps grains separate. Tip 2: a ripping-hot, uncrowded wok gives smoke. Tip 3: leave the crust undisturbed 90 seconds or it steams soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to /output/entry.txt`);
