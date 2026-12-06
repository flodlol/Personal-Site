// Takes fresh screenshots of live sites for the project pages, so they stay current.
// Runs before `next build` on Netlify. Locally it only runs with --force.
// Any failure keeps the committed image: a deploy never breaks over a screenshot.
import { execSync } from "node:child_process";
import { writeFile } from "node:fs/promises";

const previews = [
  { url: "https://study-track.app/", out: "public/study-track/home-page.png" },
];

const WIDTH = 1470;
const HEIGHT = 792;

if (!process.env.NETLIFY && !process.argv.includes("--force")) {
  console.log("[previews] skipped (not on Netlify; pass --force to run locally)");
  process.exit(0);
}

let browser;
try {
  const { default: puppeteer } = await import("puppeteer");
  // Package install scripts may be blocked, so fetch the browser here if it is missing.
  execSync("npx puppeteer browsers install chrome-headless-shell", { stdio: "inherit" });
  browser = await puppeteer.launch({
    headless: "shell",
    args: ["--no-sandbox", "--disable-setuid-sandbox"] });
  for (const { url, out } of previews) {
    try {
      const page = await browser.newPage();
      await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 2 });
      await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
      await page.goto(url, { waitUntil: "networkidle2", timeout: 45_000 });
      // Let entrance animations and late images settle.
      await new Promise((resolve) => setTimeout(resolve, 2500));
      const image = await page.screenshot({ type: "png" });
      await writeFile(out, image);
      console.log(`[previews] ${url} -> ${out}`);
      await page.close();
    } catch (error) {
      console.warn(`[previews] kept the old ${out}: ${error.message}`);
    }
  }
} catch (error) {
  console.warn(`[previews] skipped: ${error.message}`);
} finally {
  await browser?.close();
}
