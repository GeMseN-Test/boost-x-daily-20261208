// Boost X entry: publish the chosen post links, nothing else.
// The sandbox grades the JSON artifact, so this stays offline and stable:
// same input file in, byte-identical output file out, every single run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_POSTS = 4;
const here = dirname(fileURLToPath(import.meta.url));

function loadPosts(): string[] {
  const raw = readFileSync(join(here, "POSTS.json"), "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) return [];
  const list = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(list)) return [];
  return list.filter((item): item is string => typeof item === "string").slice(0, MAX_POSTS);
}

const posts = loadPosts();
// Cap is enforced above; ordering is preserved exactly as authored.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.json", JSON.stringify({ posts }, null, 2) + "\n");
console.log(`posts ${posts.length}`);
