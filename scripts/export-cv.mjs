// Builds the site, serves it, and prints cv.html to a PDF with headless Edge or Chrome.
// Output: public/Hamdhan-Mohamed-Ameen-CV.pdf (and dist/ after the next build).
import { spawn, execFileSync } from "node:child_process";
import { existsSync, copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const browsers = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
];
const browser = browsers.find(existsSync);
if (!browser) throw new Error("No Edge or Chrome found. Open /cv.html and use Save as PDF instead.");

const port = 4179;
const out = resolve("public/Hamdhan-Mohamed-Ameen-CV.pdf");

execFileSync(process.execPath, ["node_modules/vite/bin/vite.js", "build"], { stdio: "inherit" });
const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--port", String(port), "--strictPort"], { stdio: "ignore" });

try {
  let ok = false;
  for (let i = 0; i < 40 && !ok; i++) {
    await new Promise((r) => setTimeout(r, 250));
    ok = await fetch(`http://localhost:${port}/cv.html`).then((r) => r.ok).catch(() => false);
  }
  if (!ok) throw new Error("Preview server did not start");

  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    `--user-data-dir=${resolve("node_modules/.cache/cv-browser")}`,
    "--no-pdf-header-footer",
    "--virtual-time-budget=4000",
    `--print-to-pdf=${out}`,
    `http://localhost:${port}/cv.html`,
  ], { stdio: "inherit" });

  mkdirSync("dist", { recursive: true });
  copyFileSync(out, resolve("dist/Hamdhan-Mohamed-Ameen-CV.pdf"));
  console.log(`CV saved to ${out}`);
} finally {
  server.kill();
}
