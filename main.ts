// Boost X Daily 20261208 entry program.
// Copies POSTS.json to /output/posts.json deterministically; no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts: string[] };
const posts = Array.isArray(data.posts) ? data.posts.slice(0, 4) : [];
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.json", JSON.stringify({ posts }, null, 2) + "\n");
console.log(`posts ${posts.length}`);
// Deterministic output: same POSTS.json in, same bytes out, every run.
