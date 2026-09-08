import { writeFileSync } from "node:fs";

const report = `Generated: ${new Date().toISOString()} status Ready`;

const reportUrl = new URL("./data/report.txt", import.meta.url);

writeFileSync(reportUrl, report, "utf-8");

console.log("Report saved");
