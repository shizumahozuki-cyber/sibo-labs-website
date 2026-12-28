/* eslint-disable @typescript-eslint/no-require-imports */
// Regenerates public/images/social-preview.png. Usage: node tools/og.cjs  (needs Playwright)
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path");
const root = path.join(__dirname, ".."); const uri = (f, t) => `data:${t};base64,${fs.readFileSync(path.join(root, f)).toString("base64")}`;
const img = (f) => uri(`public/${f}`, "image/webp");
const html = `<style>@font-face{font-family:M;src:url(${uri("src/fonts/manrope-latin-wght-normal.woff2", "font/woff2")});font-weight:200 800}
*{margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:M;color:#fff;background:radial-gradient(700px 520px at 78% 55%,#17529f,#0d2a50 45%,transparent 75%),#081321}
.g{position:absolute;left:240px;top:330px;width:1250px}.s{position:absolute;right:25px;top:22px;width:600px}.l{position:absolute;left:72px;top:64px;display:flex;align-items:center;gap:16px;font-size:32px;font-weight:800}.l img{height:56px}.l span{font-weight:400}
h1{position:absolute;left:72px;top:205px;font-size:84px;line-height:1.03;letter-spacing:-.045em;font-weight:800}h1 b{color:#79e65a}p{position:absolute;left:72px;top:412px;font-size:28px;color:#d5e1f2;font-weight:500}</style>
<img class=g src="${img("images/globe.webp")}"><img class=s src="${img("mascot/thumb.webp")}"><div class=l><img src="${uri("src/app/icon.svg", "image/svg+xml")}"><div>SIBO <span>LABS</span></div></div><h1>Build smarter.<br><b>Grow beyond.</b></h1><p>AI, software and automation for business</p>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(root, "public/images/social-preview.png") }); await b.close(); })();
