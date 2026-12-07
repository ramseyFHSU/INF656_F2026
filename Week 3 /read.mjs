import { error } from "node:console";
import { readFileSync, readFile } from "node:fs";
//const { readFileSync } = require("node:fs");

const fileURL = new URL("./data/announcements.txt", import.meta.url);

console.log("A: read requested");
const announcement = readFileSync(fileURL, "utf8");

readFile(fileURL, "utf8", (error, text) => {
  if (error) return console.error(error.message);
  console.log(`C: ${text}`);
});

console.log(announcement);
const bytes = readFileSync(fileURL);
console.log(bytes);
console.log(bytes.toString("utf-8"));

console.log("B: Javascript continues");
