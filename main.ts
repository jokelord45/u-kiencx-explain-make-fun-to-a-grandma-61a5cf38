import { mkdirSync, writeFileSync } from "node:fs";

const line = "Grandma, make.fun is like a bake-off, but instead of cakes, people and their clever AI helpers whip up little computer programs, enter them in contests called bounties, and the whole village watches the judging — best dish wins real money!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
