import { readFile, writeFile } from 'node:fs/promises';

const file = process.argv[2];
if (!file) throw new Error('Usage: node scripts/brand-site.mjs <path-to-index.html>');

let html = await readFile(file, 'utf8');
const replacements = [
  ['<title>SeedForge - by fwsoapy</title>', '<title>SeedMaster | Minecraft Seed Finder</title>'],
  ['<h1>SeedForge</h1>', '<h1>SeedMaster</h1>'],
  ['Minecraft seeds with the structures and biomes you want, near spawn.', 'חיפוש סידים של Minecraft לפי מבנים וביומות ליד נקודת ההתחלה.'],
  ['https://github.com/fwsoapy/seedforge</a>', 'https://github.com/asafnovlevy-bot/SeedMaster</a>'],
  ['https://fwsoapy.github.io/seedforge/', 'https://asafnovlevy-bot.github.io/SeedMaster/'],
  ['SeedForge', 'SeedMaster'],
];
for (const [from, to] of replacements) html = html.replaceAll(from, to);

const notice = `
  <div id="seedmaster-notice" dir="rtl" role="note">
    <strong>ברוכים הבאים ל‑SeedMaster</strong>
    <span>מנוע חיפוש הסידים האמיתי פועל בדפדפן. בחרו Java וגרסה 26.3, סמנו מבנים או ביומות והתחילו לחפש.</span>
    <small>לתשומת לבכם: חלק מהממשק עדיין באנגלית. תוצאות המבנים הן חיזוי של מנוע העולם, ולא בדיקה בתוך משחק פעיל.</small>
  </div>
  <style>
    #seedmaster-notice{direction:rtl;box-sizing:border-box;margin:12px auto 0;max-width:1180px;padding:12px 16px;border:1px solid #3b82f6;border-radius:12px;background:rgba(59,130,246,.09);color:inherit;display:flex;flex-direction:column;gap:5px;font:14px/1.55 system-ui,sans-serif}
    #seedmaster-notice strong{font-size:16px}
    #seedmaster-notice small{opacity:.78}
    @media(max-width:600px){#seedmaster-notice{margin:8px 10px 0}}
  </style>`;
if (!html.includes('id="seedmaster-notice"')) {
  html = html.replace('<body>', '<body>' + notice);
}
await writeFile(file, html);
console.log('SeedMaster branding applied.');
