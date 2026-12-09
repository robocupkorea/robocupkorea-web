import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rename, rm, stat } from "node:fs/promises";
import path from "node:path";

const [root, relative] = process.argv.slice(2);
if (!root || !relative || !/^images\/.+\.(png|jpe?g)$/i.test(relative) ||
    relative.split("/").some((part) => !part || part === "." || part === "..") ||
    relative.includes("\\")) {
  throw new Error("Usage: npm run media:optimize -- ORIGINALS_ROOT images/path/photo.png");
}
const original = path.resolve(root, relative);
if (!(await stat(original)).isFile()) throw new Error("Original must be a file.");
const output = path.join("public", relative.replace(/\.[^.]+$/, ".webp"));
await mkdir(path.dirname(output), { recursive: true });
const temp = await mkdtemp(path.join(path.dirname(output), ".webp-"));
try {
  const candidate = path.join(temp, "image.webp");
  execFileSync("cwebp", ["-quiet", "-q", "84", "-mt", original, "-o", candidate], {
    stdio: "inherit",
  });
  await rename(candidate, output);
  console.log(`${output}: ${(await stat(original)).size} → ${(await stat(output)).size} bytes`);
} finally {
  await rm(temp, { recursive: true });
}
