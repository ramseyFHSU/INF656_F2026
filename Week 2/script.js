const fs = require("node:fs");

fs.writeFileSync("notes.txt", "My name is John.");

// your append goes here
fs.appendFileSync("notes.txt", " I live in Hays");
