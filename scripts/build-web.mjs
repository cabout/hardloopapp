// Kopieert de webapp naar www/ voor de Android-app (Capacitor).
// In www/index.html wordt capacitor.js vóór app.js geladen; de PWA zelf blijft ongewijzigd.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const OUT = 'www';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);

for (const f of ['index.html', 'app.js', 'style.css', 'manifest.json']) cpSync(f, `${OUT}/${f}`);
cpSync('icons/icon.svg', `${OUT}/icons/icon.svg`);
cpSync('node_modules/@capacitor/core/dist/capacitor.js', `${OUT}/capacitor.js`);

const html = readFileSync(`${OUT}/index.html`, 'utf8');
const tag = '<script src="app.js"></script>';
if (!html.includes(tag)) throw new Error('app.js-scripttag niet gevonden in index.html');
writeFileSync(`${OUT}/index.html`, html.replace(tag, `<script src="capacitor.js"></script>\n  ${tag}`));
console.log('www/ klaar');
