import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence Moon restaurant review (208 chars): Armstrong's sealed left
// bootprint preserved in the dining-room floor forces a twelve-pace service
// detour, yet the turbot's brown butter arrives hot; dry verdict docks one
// point for the scenic route.
const entry = "At Table 11, Yuki carried my Mare Tranquillitatis turbot twelve paces round Armstrong's sealed left bootprint rather than step over it; brown butter still arrived hot, so 9/10, minus one for the scenic route.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
