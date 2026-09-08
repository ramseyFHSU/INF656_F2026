const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const fillTemplate = require("./modules/fillTemplate");

const PORT = 3000;

//Load Data
const products = JSON.parse(
  fs.readFileSync(path.join(__dirname, "data", "products.json"), "utf-8"),
);

//load template
const overviewTemplate = fs.readFileSync(
  path.join(__dirname, "templates", "overview.html"),
  "utf8",
);

const cardTemplate = fs.readFileSync(
  path.join(__dirname, "templates", "card.html"),
  "utf8",
);
const productTemplate = fs.readFileSync(
  path.join(__dirname, "templates", "product.html"),
  "utf8",
);

//create Server
const server = http.createServer((req, res) => {
  const requestUrl = new URL(
    req.url,
    `http://${req.headers.host || `localhost:${PORT}`}`,
  );

  const pathname = requestUrl.pathname;

  if (pathname === "/" || pathname === "/overview") {
    const cardsHtml = products
      .map((item) => fillTemplate(cardTemplate, item))
      .join("");
    const page = overviewTemplate.replace(/\{\PRODUCT_CARDS\}\}/g, cardsHtml);
    res.writeHead(200, {
      "content-Type": "text/html; charset=utf-8",
    });
    return res.end(page);
  }

  if (pathname === "/item") {
    const rawId = requestUrl.searchParams.get("id");

    if (rawId === null) {
      res.writeHead(400, {
        "content-Type": "text/html; charset=utf-8",
      });
      return res.end("<h1>Missing Product</h1>");
    }

    const id = Number(rawId);
    const item = Number.isInteger(id) ? products[id] : "undefined";

    if (!item) {
      res.writeHead(404, {
        "content-Type": "text/html; charset=utf-8",
      });
      return res.end("<h1>Product not found!</h1>");
    }

    const page = fillTemplate(productTemplate, item);
    res.writeHead(200, {
      "content-Type": "text/html; charset=utf-8",
    });
    return res.end(page);
  }

  //API
  if (pathname === "/api") {
    res.writeHead(200, {
      "content-Type": "application/json; charset=utf-8",
    });
    return res.end(JSON.stringify(products, null, 2));
  }

  //404
  res.writeHead(404, {
    "content-Type": "text/html; charset=utf-8",
  });
  return res.end("<h1>Page Not Found!</h1>");
});

//Start Server
server.listen(PORT, () => {
  {
    console.log(`Server running at http://localhost:${PORT}`);
  }
});
