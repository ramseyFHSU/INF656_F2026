import { readFileSync } from "node:fs";
import { createServer } from "node:http";

const PORT = 3000;
const HOST = "127.0.0.1";

const dataUrl = new URL("./data/events.json", import.meta.url);
const eventsText = readFileSync(dataUrl, "utf8");
const events = JSON.parse(eventsText);

const server = createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  // response.setHeader("Content-Type", "text/plain; charset=utf-8");
  // response.end("Campus events API");
  // response.statusCode = 200;
  // response.setHeader("Content-Type", "text/plain; charset=utf-8");
  // response.end("Welcome");
  console.log(request.method);
  console.log(request.url);

  if (pathname === "/") {
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return response.end("<h1>Campus Events Home</h1>");
  }

  if (pathname === "/events") {
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
    });
    return response.end(JSON.stringify(events));
  }

  response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  return response.end("<h1>Page Not Found!</h1>");
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
