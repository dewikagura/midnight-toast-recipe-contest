import { mkdirSync, writeFileSync } from "node:fs";

// One thick slice, four pantry staples, and a toaster — the whole midnight recipe in a single string.
const entry = `Midnight Soy-Honey Toast

Take one thick slice of white bread and toast it until the edges turn deep gold and the crust crackles. While it is still steaming, spread 1 tablespoon of salted butter over the top and let it sink into every crater. Drizzle 1 teaspoon of soy sauce across the butter, then follow with 1 teaspoon of honey. The butter turns salty and shining under the honey; finish with a pinch of chilli flakes. Swap the honey for maple syrup, or top with a fried egg. Eat it standing at the kitchen sink, before it cools. Toast on high heat so the middle stays soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
