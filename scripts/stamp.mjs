// Run at deploy time (see .github/workflows/pages.yml). Stamps one build id into the page and
// version.json, and fills sw.js with the file list and a content hash, so installed apps update
// on every deploy and show the "updated" banner.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const BUILD_ID = (process.env.GITHUB_SHA || '').slice(0, 10) || Date.now().toString(36);
const files = ['./', 'index.html', 'sets.json', 'words.json', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

// Hash file contents (not just names) so a sets.json change is a new version too.
const hash = createHash('sha256');
for (const f of files.slice(1).sort()) hash.update(f).update(readFileSync(f));
const version = hash.digest('hex').slice(0, 10);

writeFileSync('sw.js', readFileSync('sw.js', 'utf8')
  .replace("'__VERSION__'", JSON.stringify('practice-cards-' + version))
  .replace("['__FILES__']", JSON.stringify(files)));
writeFileSync('index.html', readFileSync('index.html', 'utf8').replace('__APP_VERSION__', BUILD_ID));
writeFileSync('version.json', JSON.stringify({ version: BUILD_ID }));
console.log('stamped', BUILD_ID, version);
