import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const htmlArg = process.argv[2] || "examples/map-clustering/explainer.html";
const htmlPath = resolve(htmlArg);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const shots = resolve(root, "examples/map-clustering/screenshots");
mkdirSync(shots, { recursive: true });

const port = 47632;
const server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1"], {
  cwd: root,
  stdio: "ignore",
});

function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

const errors = [];
try {
  await wait(400);
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/opt/google/chrome/chrome",
    headless: true,
  });
  const page = await browser.newPage();
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("response", (res) => {
    if (res.status() < 400) return;
    const url = res.url();
    if (url.endsWith("/favicon.ico")) return;
    errors.push(`${res.status()} ${url}`);
  });
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const loc = msg.location();
    const text = `${msg.text()} ${loc.url || ""}`;
    if (text.includes("favicon.ico")) return;
    errors.push(text);
  });
  const urlPath = htmlPath.startsWith(root) ? htmlPath.slice(root.length) : "/examples/map-clustering/explainer.html";
  await page.goto(`http://127.0.0.1:${port}${urlPath}`, { waitUntil: "networkidle" });
  await page.setViewportSize({ width: 1280, height: 900 });
  const readout = page.locator("#readout");
  await readout.waitFor();
  const before = await readout.innerText();
  await page.getByRole("button", { name: "Grid" }).click();
  await page.waitForTimeout(200);
  const after = await readout.innerText();
  if (before === after) errors.push("toggle did not change the readout");
  await page.locator("#pile-n").fill("30");
  const pile = await page.locator("#pile-out").innerText();
  if (!pile.includes("435")) errors.push(`pile count unexpected: ${pile}`);
  await page.screenshot({ path: resolve(shots, "desktop.png"), fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: resolve(shots, "mobile.png"), fullPage: true });
  await browser.close();
} finally {
  server.kill("SIGTERM");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("smoke ok");
console.log(shots);
