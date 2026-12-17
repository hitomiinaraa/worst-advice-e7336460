// A family loan sounds warm until the holiday table
// quietly turns into a billing office with side dishes.
// The joke lives in that collision: kindness on one side,
// an unpaid balance sitting down to dinner on the other.
// One quoted sentence carries the setup, then the scene
// does the damage without needing a long explanation.
// Gravy is the perfect prop because it belongs at a feast,
// not next to paperwork, reminders, and awkward smiles.
// Keep the line tight, let the image land, and stop.
// A borrowed sentence can collect interest for years.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "\"Lend him the money, he's family\" — now Thanksgiving has a collections department, and it's me, passing the gravy and a payment plan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
