import { access, readdir, rename, rmdir, unlink } from "node:fs/promises";
import path from "node:path";

// App Router needs the locale segment during rendering. Publish the Korean
// pages and their navigation payloads at the existing, unprefixed URLs.
const moves = [
  ["ko.html", "index.html"],
  ["ko.txt", "index.txt"],
  ...(await readdir("out/ko")).map((name) => [`ko/${name}`, name]),
];

for (const [, destination] of moves) {
  const exists = await access(path.join("out", destination)).then(
    () => true,
    (error) => {
      if (error.code === "ENOENT") return false;
      throw error;
    },
  );
  if (exists) throw new Error(`Static export path already exists: ${destination}`);
}

for (const [source, destination] of moves) {
  await rename(path.join("out", source), path.join("out", destination));
}
await rmdir("out/ko");

// Next exports the notFound() result as a file for this locale. Let the
// static host return an actual 404 for the Korean-only page.
for (const extension of ["html", "txt"]) {
  await unlink(`out/en/info/learning-centers.${extension}`).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
}
