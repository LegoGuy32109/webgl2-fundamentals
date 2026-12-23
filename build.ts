// Builds the page into dist/, which Vercel serves as static files.
import { rm } from "node:fs/promises";
import tailwind from "bun-plugin-tailwind";

await rm("dist", { recursive: true, force: true });
await Bun.build({
  entrypoints: ["index.html"],
  outdir: "dist",
  minify: true,
  publicPath: "/",
  plugins: [tailwind],
});
