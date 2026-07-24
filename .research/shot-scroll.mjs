// 스크롤 시뮬레이션 후 풀페이지 스크린샷 (whileInView 애니메이션 트리거용)
// 사용: node shot-scroll.mjs <출력파일> <너비> <높이>
import { chromium } from "playwright";

const out = process.argv[2];
const width = parseInt(process.argv[3] || "1440", 10);
const height = parseInt(process.argv[4] || "900", 10);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto("http://localhost:5174/", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

await page.evaluate(async () => {
  const step = Math.floor(window.innerHeight * 0.65);
  const total = document.body.scrollHeight;
  for (let y = 0; y <= total; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 320));
  }
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 900));
});

await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log("saved:", out);
