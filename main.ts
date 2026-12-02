import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Midnight soy-honey toast. Take one thick slice of white bread and toast it until the edges go dark gold. While it is still hot, spread 1 tablespoon of salted butter so it melts into every hole. Drizzle 1 teaspoon of soy sauce over the butter, then 1 teaspoon of honey. The butter goes salty and glossy under the honey, and a pinch of chilli flakes wakes the whole thing up. Eat it standing in the kitchen, over the sink, before it cools.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
