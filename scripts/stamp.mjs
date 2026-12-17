// Run at deploy time (see .github/workflows/pages.yml). Stamps one build id into the page and
// version.json, and fills sw.js with the file list and a content hash, so installed apps update
// on every deploy and show the "updated" banner.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

// Prefer the committed version.json (bumped by scripts/bump.mjs on every change), so a plain branch deploy
// and this workflow serve the same id and the app never sees two "updates" for one push.
let committed = null; try { committed = JSON.parse(readFileSync('version.json', 'utf8')).version; } catch {}
const BUILD_ID = committed || (process.env.GITHUB_SHA || '').slice(0, 10) || Date.now().toString(36);
const files = ['./', 'index.html', 'sets.json', 'words.json', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

// Hash file contents (not just names) so a sets.json change is a new version too.
const hash = createHash('sha256');
for (const f of files.slice(1).sort()) hash.update(f).update(readFileSync(f));
const version = hash.digest('hex').slice(0, 10);

writeFileSync('sw.js', readFileSync('sw.js', 'utf8')
  .replace("const STAMPED_VERSION = '__VERSION__'", 'const STAMPED_VERSION = ' + JSON.stringify('practice-cards-' + version))
  .replace("const STAMPED_FILES = ['__FILES__']", 'const STAMPED_FILES = ' + JSON.stringify(files)));
writeFileSync('index.html', readFileSync('index.html', 'utf8').replace('__APP_VERSION__', BUILD_ID));
writeFileSync('version.json', JSON.stringify({ version: BUILD_ID }));
console.log('stamped', BUILD_ID, version);
