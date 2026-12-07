const express = require("express");
const app = express();
const fs = require("node:fs");
const path = require("node:path");
const fillTemplate = require("./modules/fillTemplate");

const PORT = 3000;

const products = JSON.parse(
  fs.readFileSync(path.join(__dirname, "data", "products.json")),
);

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

app.get("/", (req, res) => {
  res.send("Product Store");
});

app.get(["/", "/overview"], (req, res) => {
  const cardsHtml = products
    .map((item) => fillTemplate(cardTemplate, item))
    .join("");
  const page = overviewTemplate.replace("{{PRODUCT_CARDS}}", cardsHtml);
  res.status(200).send(page);
});

app.get("/item", (req, res) => {
  const rawId = req.query.id;

  if (rawId === undefined) {
    return res.status(400).send("<h1>Missing Product</h1>");
  }

  const id = Number(rawId);
  const item = products.find((product) => product.id === id);

  if (!item) {
    return res.status(404).send("<h1> Product Not Found!</h1>");
  }

  const page = fillTemplate(productTemplate, item);
  res.status(200).send(page);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
