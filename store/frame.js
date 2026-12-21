// Renders the store screenshots from the raw phone captures in store/raw.
// Usage: node frame.js android|iphone   (CHROME=path to chrome.exe if Chrome is not found)
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { chromium } = require('playwright-core');

const root = path.resolve(__dirname, '..');
const raw = path.join(__dirname, 'raw');

const shots = [
    ['1_sok', 'Søk på navn eller ingrediens', false],
    ['2_porsjoner', 'Velg antall porsjoner', false],
    ['3_lagret', 'Alle oppskriftene lagres på telefonen', true],
    ['4_handleliste', 'Send ingrediensene til handlelista', false],
    ['5_favoritter', 'Lagre favorittene dine', false],
];

const plane = (ink, size) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path fill="${ink}" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>`;

const devices = {
    android: {
        width: 1080,
        height: 1920,
        out: path.join(root, 'fastlane/metadata/android/nb-NO/images/phoneScreenshots'),
        css: `
body{gap:60px}
h1{max-width:900px;min-height:162px;font-size:72px}
.phone{width:690px;padding:16px;border-radius:72px;background:#1f1710;box-shadow:0 30px 70px rgba(0,0,0,.45),inset 0 0 0 2px #3a2c20}
.screen{border-radius:56px}
.sb{height:72px;padding:4px 40px 0 44px;font-family:Roboto,sans-serif;font-size:23px;color:#1c1b1f}
.ic{gap:8px}
.cam{position:absolute;top:22px;left:50%;width:24px;height:24px;margin-left:-12px;border-radius:50%;background:#111}`,
        bar: offline => {
            const ink = '#1c1b1f';
            const wifi = `<svg width="25" height="25" viewBox="0 0 24 24"><path fill="${ink}" d="M12 21 0 7.5C3.3 4.7 7.5 3 12 3s8.7 1.7 12 4.5z"/></svg>`;
            const batt = `<svg width="40" height="22" viewBox="0 0 56 30"><rect x="1" y="2" width="48" height="26" rx="7" fill="${ink}"/><rect x="50" y="10" width="4" height="10" rx="2" fill="${ink}"/></svg>`;
            return `<span>12:00</span><span class="ic">${offline ? plane(ink, 25) : wifi}${batt}</span>`;
        },
        notch: '<div class="cam"></div>',
    },
    iphone: {
        width: 1320,
        height: 2868,
        // App Store Connect takes 1206 x 2622 for the 6.3" iPhone slot.
        resize: [1206, 2622],
        out: path.join(root, 'fastlane/screenshots/no'),
        css: `
body{gap:80px}
h1{max-width:1100px;min-height:236px;font-size:100px}
.phone{width:1000px;padding:22px;border-radius:150px;background:linear-gradient(145deg,#6b625a,#2b2622 45%,#4a433d);box-shadow:0 40px 90px rgba(0,0,0,.5)}
.phone:before{content:"";position:absolute;inset:7px;border-radius:143px;background:#0b0b0b}
.screen{border-radius:128px}
.sb{height:124px;padding:14px 76px 0 104px;font-family:Inter,-apple-system,sans-serif;font-weight:600;font-size:38px;color:#111;letter-spacing:-.5px}
.ic{gap:12px}
.island{position:absolute;top:30px;left:50%;width:250px;height:72px;margin-left:-125px;border-radius:36px;background:#000}`,
        bar: offline => {
            const ink = '#111';
            const signal = `<svg width="34" height="22" viewBox="0 0 34 22">${[0, 1, 2, 3]
                .map(i => `<rect x="${i * 9}" y="${16 - i * 5}" width="6" height="${6 + i * 5}" rx="1.5" fill="${ink}"/>`)
                .join('')}</svg>`;
            const wifi = `<svg width="30" height="22" viewBox="0 0 30 22"><path fill="${ink}" d="M15 21.5 10.6 16.6a6.4 6.4 0 0 1 8.8 0z"/><path fill="${ink}" d="M15 9.6c3.3 0 6.3 1.3 8.5 3.4l-2.3 2.6a9 9 0 0 0-12.4 0L6.5 13c2.2-2.1 5.2-3.4 8.5-3.4z"/><path fill="${ink}" d="M15 2.5c5.3 0 10.1 2.1 13.6 5.5l-2.3 2.6A16.6 16.6 0 0 0 15 6.1c-4.4 0-8.4 1.7-11.3 4.5L1.4 8C4.9 4.6 9.7 2.5 15 2.5z"/></svg>`;
            const batt = `<svg width="46" height="22" viewBox="0 0 46 22"><rect x="1" y="1" width="39" height="20" rx="6" fill="none" stroke="${ink}" stroke-opacity=".4" stroke-width="2"/><rect x="4" y="4" width="33" height="14" rx="3.5" fill="${ink}"/><path d="M42.5 8v6a3 3 0 0 0 0-6z" fill="${ink}" fill-opacity=".45"/></svg>`;
            return `<span>9:41</span><span class="ic">${offline ? plane(ink, 26) : signal + wifi}${batt}</span>`;
        },
        notch: '<div class="island"></div>',
    },
};

const page = (d, file, title, offline) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=Roboto:wght@500&family=Inter:wght@600&display=block" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}
body{width:${d.width}px;height:${d.height}px;overflow:hidden;background:#4A3726;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center}
.glow{position:absolute;inset:0;background:radial-gradient(ellipse 90% 40% at 50% 0%,#5d4530 0%,transparent 75%)}
h1{position:relative;display:flex;align-items:flex-end;justify-content:center;text-align:center;font-family:Fraunces,serif;font-weight:700;color:#FAF6EC;line-height:1.12;text-wrap:balance}
.phone{position:relative}
.screen{position:relative;overflow:hidden;background:#FAF6EC;aspect-ratio:1440/3120}
.screen img{width:100%;display:block}
.sb{position:absolute;left:0;right:0;top:0;background:#FAF6EC;display:flex;align-items:center;justify-content:space-between}
.ic{display:flex;align-items:center}
${d.css}
</style></head><body><div class="glow"></div>
<h1>${title}</h1>
<div class="phone"><div class="screen"><img src="data:image/png;base64,${fs.readFileSync(file).toString('base64')}"><div class="sb">${d.bar(offline)}</div>${d.notch}</div></div>
</body></html>`;

(async () => {
    const d = devices[process.argv[2]];
    if (!d) {
        console.error('Usage: node frame.js android|iphone');
        process.exit(1);
    }
    fs.mkdirSync(d.out, { recursive: true });
    const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' });
    const tab = await browser.newPage({ viewport: { width: d.width, height: d.height }, deviceScaleFactor: 1 });
    for (const [name, title, offline] of shots) {
        await tab.setContent(page(d, path.join(raw, `${name}.png`), title, offline), { waitUntil: 'networkidle' });
        await tab.evaluate(() => document.fonts.ready);
        let png = await tab.screenshot({ type: 'png' });
        if (d.resize) png = await sharp(png).resize(d.resize[0], d.resize[1], { fit: 'fill' }).png().toBuffer();
        fs.writeFileSync(path.join(d.out, `${name}.png`), png);
        console.log(path.relative(root, path.join(d.out, `${name}.png`)));
    }
    await browser.close();
})();
