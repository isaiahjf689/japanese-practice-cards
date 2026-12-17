// Run before committing a change: gives the site a new version id, which installed apps watch for.
import { writeFileSync } from 'node:fs';
const version = Date.now().toString(36);
writeFileSync('version.json', JSON.stringify({ version }) + '\n');
console.log('version', version);
