import { build } from "esbuild";
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";

const template = await readFile("templates/index.html", "utf8");
const iconNames = new Set(
  [...template.matchAll(/data-icon="([^"]+)"/g)].map((match) => match[1]),
);
for (const name of ["volume-2", "grid-2x2"]) iconNames.add(name);
const icons = Object.fromEntries(
  await Promise.all(
    [...iconNames].map(async (name) => [
      name,
      await readFile(
        "node_modules/lucide-static/icons/" + name + ".svg",
        "utf8",
      ),
    ]),
  ),
);
await rm("static/build", { recursive: true, force: true });
await build({
  entryPoints: ["client/app.js"],
  outdir: "static/build",
  bundle: true,
  minify: true,
  format: "esm",
  splitting: true,
  target: "es2022",
  loader: { ".woff": "file", ".woff2": "file" },
  assetNames: "fonts/[name]",
  chunkNames: "chunks/[name]-[hash]",
  plugins: [
    {
      name: "icons",
      setup(builder) {
        builder.onResolve({ filter: /^flaskmate-icons$/ }, () => ({
          path: "icons",
          namespace: "flaskmate",
        }));
        builder.onLoad({ filter: /.*/, namespace: "flaskmate" }, () => ({
          contents: JSON.stringify(icons),
          loader: "json",
        }));
      },
    },
  ],
});
const notices = [];
for (const name of [
  "three",
  "chess.js",
  "lucide-static",
  "@fontsource/dm-sans",
  "@fontsource/playfair-display",
]) {
  notices.push(
    name + "\n" + (await readFile("node_modules/" + name + "/LICENSE", "utf8")),
  );
}
await writeFile("static/build/THIRD-PARTY-NOTICES.txt", notices.join("\n\n"));
await mkdir("dist/static", { recursive: true });
await rm("dist/static/build", { recursive: true, force: true });
await cp("static/build", "dist/static/build", { recursive: true });
await cp("static/rook.png", "dist/static/rook.png");
await cp("templates/index.html", "dist/index.html");
