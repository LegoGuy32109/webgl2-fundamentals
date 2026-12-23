// The local server. On Vercel the page is static files from `bun run build`.
import page from "./index.html";

const server = Bun.serve({
  hostname: "0.0.0.0",
  port: Number(Bun.env.PORT ?? 8000),
  development: true,
  routes: { "/": page },
});

console.log(`Listening on ${server.url}`);
