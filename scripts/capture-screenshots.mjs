import { chromium } from "playwright";
import { mkdir } from "fs/promises";

const outDir = "/opt/cursor/artifacts";
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();

await page.setViewportSize({ width: 1280, height: 900 });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.screenshot({ path: `${outDir}/homepage-desktop.png`, fullPage: true });

await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.screenshot({ path: `${outDir}/homepage-mobile.png`, fullPage: true });

await browser.close();
console.log("Screenshots saved to", outDir);