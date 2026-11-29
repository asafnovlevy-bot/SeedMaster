import { readFile, writeFile } from 'node:fs/promises';

const file = process.argv[2];
if (!file) throw new Error('Usage: node scripts/brand-site.mjs <path-to-index.html>');

let html = await readFile(file, 'utf8');

const replacements = [
  ['<html lang="en">', '<html lang="he" dir="rtl">'],
  ['<title>SeedForge - by fwsoapy</title>', '<title>SeedMaster | מחפש סידים ל-Minecraft</title>'],
  ['<h1>SeedForge</h1>', '<h1>SeedMaster</h1>'],
  ['Minecraft seeds with the structures and biomes you want, near spawn.', 'חיפוש סידים של Minecraft לפי מבנים וביומות ליד נקודת ההתחלה.'],
  ['https://github.com/fwsoapy/seedforge', 'https://github.com/asafnovlevy-bot/SeedMaster'],
  ['https://fwsoapy.github.io/seedforge/', 'https://asafnovlevy-bot.github.io/SeedMaster/'],
  ['SeedForge', 'SeedMaster'],
  ['<meta name="author" content="fwsoapy" />', '<meta name="author" content="SeedMaster contributors" />'],
  ['<meta property="og:site_name" content="SeedForge" />', '<meta property="og:site_name" content="SeedMaster" />'],
  ['<meta property="og:title" content="SeedForge - Minecraft Seed Finder for Java and Bedrock" />', '<meta property="og:title" content="SeedMaster - Minecraft Seed Finder for Java and Bedrock" />'],
  ['<meta name="twitter:title" content="SeedForge - Minecraft Seed Finder for Java and Bedrock" />', '<meta name="twitter:title" content="SeedMaster - Minecraft Seed Finder for Java and Bedrock" />'],
  ['"name": "SeedForge"', '"name": "SeedMaster"'],
  ['"alternateName": "SeedForge Minecraft Seed Finder"', '"alternateName": "SeedMaster Minecraft Seed Finder"'],
  ['"codeRepository": "https://github.com/fwsoapy/seedforge"', '"codeRepository": "https://github.com/asafnovlevy-bot/SeedMaster"'],
];

for (const [from, to] of replacements) html = html.replaceAll(from, to);

const notice = `
  <div id="seedmaster-notice" role="note">
    <strong>ברוכים הבאים ל‑SeedMaster</strong>
    <span>בחרו Java או Bedrock, גרסת Minecraft, מבנים וביומות. הגדירו מרחקים ולחצו על חיפוש כדי לקבל סידים שמחושבים במנוע העולם האמיתי.</span>
    <small>החיפוש מתבצע בדפדפן שלכם. תוצאות הן חיזוי של מנוע יצירת העולם, ולא בדיקה בתוך משחק פעיל. ממשק החיפוש עצמו עדיין באנגלית.</small>
  </div>
  <style>
    #seedmaster-notice{direction:rtl;box-sizing:border-box;margin:12px auto 0;max-width:1180px;padding:14px 18px;border:1px solid #3b82f6;border-radius:14px;background:rgba(59,130,246,.09);color:inherit;display:flex;flex-direction:column;gap:6px;font:14px/1.65 system-ui,sans-serif}
    #seedmaster-notice strong{font-size:17px}
    #seedmaster-notice small{opacity:.78}
    @media(max-width:600px){#seedmaster-notice{margin:8px 10px 0;padding:12px}}
  </style>`;
if (!html.includes('id="seedmaster-notice"')) {
  if (!html.includes('<body>')) throw new Error('Expected body element was not found; refusing to brand an unknown page.');
  html = html.replace('<body>', '<body>' + notice);
}
if (!html.includes('https://asafnovlevy-bot.github.io/SeedMaster/')) {
  throw new Error('SeedMaster canonical URL replacement failed.');
}
await writeFile(file, html);
console.log('SeedMaster branding and metadata applied.');
