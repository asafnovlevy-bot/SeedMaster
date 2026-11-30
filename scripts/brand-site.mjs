import { readFile, writeFile, copyFile } from 'node:fs/promises';

const file = process.argv[2];
if (!file) throw new Error('Usage: node scripts/brand-site.mjs <path-to-index.html>');
let html = await readFile(file, 'utf8');

const seedmasterLogo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="25" fill="#183b2b"/>
  <path d="M20 28h88v72H20z" fill="#2f7044"/>
  <path d="M20 28h88v19H20z" fill="#74c95b"/>
  <path d="M29 47h70v44H29z" fill="#28583a"/>
  <path d="M53 84c-12-18-7-38 11-48 12 16 11 33-1 48z" fill="#f1c66d"/>
  <path d="M63 81c-2-18 7-31 23-35 3 17-5 30-23 35z" fill="#b87935"/>
  <path d="M58 54c-1-13 5-22 17-27 4 12-2 22-17 27z" fill="#9be36d"/>
  <path d="M59 53l7 12" stroke="#e9f6d8" stroke-width="4" stroke-linecap="round"/>
  <path d="M33 99h62" stroke="#a5e879" stroke-width="7" stroke-linecap="round"/>
</svg>`;

const replacements = [
  ['<html lang="en">', '<html lang="he" dir="rtl">'],
  ['src="./logo.png" alt=""', 'src="./seedmaster-logo.svg" alt="SeedMaster logo"'],
  ['<link rel="icon" href="./logo.png" type="image/png" />', '<link rel="icon" href="./seedmaster-logo.svg" type="image/svg+xml" />'],
  ['<link rel="apple-touch-icon" href="./logo.png" />', '<link rel="apple-touch-icon" href="./seedmaster-logo.svg" />'],
  ['<title>SeedForge - by fwsoapy</title>', '<title>SeedMaster | Minecraft Seed Finder</title>'],
  ['<h1>SeedForge</h1>', '<h1>SeedMaster</h1>'],
  ['Minecraft seeds with the structures and biomes you want, near spawn.', 'Find Minecraft seeds with the structures and biomes you want.'],
  ['https://fwsoapy.github.io/seedforge/', 'https://asafnovlevy-bot.github.io/SeedMaster/'],
  ['SeedForge', 'SeedMaster'],
  ['<meta name="author" content="fwsoapy" />', '<meta name="author" content="SeedMaster contributors" />'],
  ['<meta property="og:site_name" content="SeedForge" />', '<meta property="og:site_name" content="SeedMaster" />'],
  ['<meta property="og:title" content="SeedForge - Minecraft Seed Finder for Java and Bedrock" />', '<meta property="og:title" content="SeedMaster - Minecraft Seed Finder for Java and Bedrock" />'],
  ['<meta name="twitter:title" content="SeedForge - Minecraft Seed Finder for Java and Bedrock" />', '<meta name="twitter:title" content="SeedMaster - Minecraft Seed Finder for Java and Bedrock" />'],
  ['"name": "SeedForge"', '"name": "SeedMaster"'],
  ['"alternateName": "SeedForge Minecraft Seed Finder"', '"alternateName": "SeedMaster Minecraft Seed Finder"'],
];
for (const [from, to] of replacements) html = html.replaceAll(from, to);
html = html.replace('<a class="ghost-link" href="https://github.com/fwsoapy/seedforge" target="_blank" rel="noreferrer noopener">GitHub</a>', '');
const themeButtonStart = html.indexOf('<button id="theme"');
if (themeButtonStart >= 0 && !html.includes('href="#about"')) {
  const themeButtonEnd = html.indexOf('</button>', themeButtonStart);
  if (themeButtonEnd >= 0) {
    const insertAt = themeButtonEnd + '</button>'.length;
    html = html.slice(0, insertAt) + '\n        <a class="ghost-link" href="#about">About</a>' + html.slice(insertAt);
  }
}
html = html.replace('"codeRepository": "https://github.com/fwsoapy/seedforge",', '');
html = html.replace('"author": { "@type": "Person", "name": "fwsoapy", "url": "https://github.com/fwsoapy" },', '"author": { "@type": "Organization", "name": "SeedMaster" },');
const disclaimerStart = html.indexOf('Unofficial fan tool.');
if (disclaimerStart >= 0) {
  const paragraphStart = html.lastIndexOf('<p>', disclaimerStart);
  const paragraphEnd = html.indexOf('</p>', disclaimerStart);
  if (paragraphStart < 0 || paragraphEnd < 0) throw new Error('Could not safely locate the footer disclaimer.');
  html = html.slice(0, paragraphStart) + '<p class="seedmaster-legal">© 2026 SeedMaster. All rights reserved for original design, branding and site content. Third-party components retain their own licenses. <a href="./SEEDFORGE_LICENSE.txt">Engine license</a> · <a href="./THIRD_PARTY_LICENSES.md">Third-party license notices</a>.</p>' + html.slice(paragraphEnd + 4);
}

const design = `
<style id="seedmaster-redesign">
  body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0}
  .topbar{position:sticky;top:0;z-index:20;backdrop-filter:blur(16px);background:color-mix(in srgb,var(--panel) 88%,transparent);border-bottom:1px solid var(--line);box-shadow:0 5px 24px rgba(0,0,0,.06)}
  .brand-mark{border-radius:15px;box-shadow:0 5px 18px rgba(0,0,0,.14)}
  .topbar h1{font-size:clamp(21px,3vw,28px);letter-spacing:-.7px}
  .tagline{max-width:55ch;line-height:1.5}
  main{max-width:1280px;width:100%;margin:0 auto;gap:18px}
  .panel{border:1px solid var(--line);border-radius:18px;box-shadow:0 8px 30px rgba(0,0,0,.045);padding:clamp(16px,2.3vw,26px)}
  .section{padding-top:21px;margin-top:21px;border-top:1px solid var(--line)}
  .section-head h2,#results-panel>h2{font-size:18px;letter-spacing:-.25px}
  .field>span:first-child{font-weight:650}
  input,select{min-height:42px;border-radius:10px}
  button{min-height:40px;border-radius:11px;transition:transform .15s ease,filter .15s ease,box-shadow .15s ease}
  button:hover:not(:disabled){filter:brightness(1.04);transform:translateY(-1px)}
  .primary{box-shadow:0 5px 14px color-mix(in srgb,var(--accent) 25%,transparent);padding-inline:22px}
  .chip-grid{gap:9px}.chip{border-radius:12px;min-height:42px}
  .result{border-radius:15px;padding:16px}
  .stats{gap:10px}.stats>div{padding:13px;border:1px solid var(--line);border-radius:13px;background:var(--bg-input)}
  .stats strong{font-size:clamp(19px,2.5vw,26px)}
  .language-control{display:inline-flex;align-items:center;gap:7px;padding:3px 8px;border:1px solid var(--line);border-radius:11px;background:var(--bg-input);color:var(--text)}
  .language-control select{border:0;background:transparent;min-height:34px;padding:3px 24px 3px 6px;font:inherit;color:inherit;max-width:132px}
  .language-globe{font-size:19px;opacity:.8}
  #seedmaster-notice{direction:inherit;box-sizing:border-box;max-width:1280px;margin:16px auto 0;padding:13px 17px;border:1px solid color-mix(in srgb,var(--accent) 35%,var(--line));border-radius:15px;background:color-mix(in srgb,var(--accent) 7%,var(--panel));display:flex;align-items:center;gap:12px;color:var(--text);font:14px/1.55 system-ui,sans-serif}
  #seedmaster-notice .notice-mark{font-size:22px}#seedmaster-notice strong{font-size:15px}#seedmaster-notice span{opacity:.86}
  .about-panel{display:flex;align-items:flex-start;gap:16px;margin:18px auto 0;max-width:1280px}
  .about-mark{width:48px;height:48px;flex:0 0 48px;display:grid;place-items:center;border-radius:14px;background:color-mix(in srgb,var(--accent) 12%,var(--panel));font-size:25px}
  .about-panel h2{margin:0 0 8px;font-size:19px}
  .about-panel p{margin:0;max-width:72ch;line-height:1.8;color:var(--muted)}
  .site-footer{max-width:1280px;margin:0 auto;padding:24px 20px 34px;color:var(--muted);font-size:13px;line-height:1.7}
  .site-footer .seedmaster-legal{margin:16px 0 0;padding-top:15px;border-top:1px solid var(--line);text-align:center}
  .site-footer .seedmaster-legal a{color:var(--accent);text-decoration:underline;text-underline-offset:3px}
  .topbar-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .language-control{gap:8px;padding:5px 9px}
  .language-control .language-label{font-size:13px;font-weight:600}
  .language-control select{max-width:145px;cursor:pointer}
  #app{padding-bottom:18px}
  .panel{transition:box-shadow .2s ease,border-color .2s ease}
  .panel:focus-within{border-color:color-mix(in srgb,var(--accent) 40%,var(--line))}
  .stats>div{transition:transform .18s ease}
  .stats>div:hover{transform:translateY(-2px)}
  html[dir=rtl] .topbar-actions,html[dir=rtl] .actions,html[dir=rtl] .check-input{direction:rtl}
  html[dir=rtl] .hits .coords{text-align:left}
  html[dir=rtl] .topbar-actions .ghost-link{margin-inline-start:auto}
  html[data-language=ar]{font-family:"Noto Sans Arabic",Tahoma,Arial,sans-serif}
  html[data-language=zh]{font-family:"Noto Sans SC","Microsoft YaHei",sans-serif}
  html[dir=rtl] .actions{justify-content:flex-start}
  html[dir=rtl] .row{direction:rtl}
  html[dir=rtl] .site-footer{text-align:right}
  html[dir=ltr] .site-footer{text-align:left}
  @media(max-width:620px){.topbar{position:relative;padding:13px 15px}.topbar-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.topbar-actions .ghost-link{margin-inline-start:auto}#seedmaster-notice{margin:10px 12px 0;padding:11px 13px;align-items:flex-start}.panel{border-radius:15px}.language-control{margin-inline-end:auto}}
  @media(prefers-reduced-motion:reduce){button{transition:none}button:hover:not(:disabled){transform:none}}
</style>`;
if (!html.includes('id="seedmaster-redesign"')) html = html.replace('</head>', design + '\n</head>');

const aboutSection = `
    <section class="panel about-panel" id="about" aria-labelledby="about-title">
      <div class="about-mark" aria-hidden="true">👋</div>
      <div>
        <h2 id="about-title">About</h2>
        <p>Hi, I’m Asaf. I’m 11 years old, and I created this website to find Minecraft seeds easily and efficiently. Thank you for everything! I hope you enjoy the website and find it useful.</p>
      </div>
    </section>
`;

const notice = `
<div id="seedmaster-notice" role="note">
  <span class="notice-mark" aria-hidden="true">🧭</span>
  <div><strong>Welcome to SeedMaster</strong><br><span>Build Minecraft seed searches across structures and biomes. Choose your edition, version, distance rules and search target.</span></div>
</div>`;
if (!html.includes('id="about"')) html = html.replace('<footer class="site-footer">', aboutSection + '<footer class="site-footer">');
if (!html.includes('id="seedmaster-notice"')) {
  if (!html.includes('<body>')) throw new Error('Expected body element was not found; refusing to brand an unknown page.');
  html = html.replace('<body>', '<body>' + notice);
}
if (!html.includes('src="./i18n.js"')) html = html.replace('</body>', '  <script type="module" src="./i18n.js"></script>\n</body>');
else html = html.replace('<script src="./i18n.js"></script>', '<script type="module" src="./i18n.js"></script>');
if (!html.includes('https://asafnovlevy-bot.github.io/SeedMaster/')) throw new Error('SeedMaster canonical URL replacement failed.');
await writeFile(file, html);
await writeFile(file.replace(/index\\.html$/, 'seedmaster-logo.svg'), seedmasterLogo);
await copyFile(new URL('./i18n.js', import.meta.url), file.replace(/index\.html$/, 'i18n.js'));
console.log('SeedMaster branding, about section, legal footer, responsive redesign, and stable five-language switching applied.');