import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const types = {
  ".json": "application/json",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};
const port = Number(process.env.PORT || 5173);
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    const name = path === "/" ? "index.html" : path.slice(1);
    if (
      !/^(assets\/)?[\w.-]+$/.test(name) ||
      !Object.hasOwn(types, extname(name))
    )
      throw Error();
    const file = await readFile(new URL("./dist/" + name, import.meta.url));
    res.writeHead(200, {
      "Content-Type": types[extname(name)],
      "X-Content-Type-Options": "nosniff",
      "Content-Length": file.length,
    });
    res.end(file);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});
server.on("error", (e) => {
  console.error(e.message);
  process.exitCode = 1;
});
server.listen(port, "127.0.0.1", () =>
  console.log(
    "Wafa Abbas portfolio — http://127.0.0.1:" + port + "  (Ctrl+C to stop)",
  ),
);
