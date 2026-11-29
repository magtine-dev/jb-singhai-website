// Downloads the website photos from Pexels into assets/img/photos.
// Run once from the project folder:  node scripts/fetch-images.mjs
// Needs Node.js 18 or newer. Photos are free to use under the Pexels licence (https://www.pexels.com/license/).
import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'img', 'photos');
const photos = [
  ['team-meeting', 30677714],
  ['working-session', 30688593],
  ['consultants-collaborating', 30690402],
  ['focus-group', 33688258],
  ['document-review', 37568245],
  ['training-session', 31820975],
  ['community-gathering', 30616604],
  ['national-assembly-abuja', 33806113],
  ['private-sector-professional', 34690060],
  ['community-meeting', 32809721],
  ['abuja-aerial', 31187374]
];
await mkdir(out, { recursive: true });
let failed = 0;
for (const [name, id] of photos) {
  const file = join(out, `${name}.jpg`);
  try { await access(file); console.log(`skip  ${name}.jpg (already there)`); continue; } catch {}
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (site asset download)' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    console.log(`saved ${name}.jpg`);
  } catch (e) { failed++; console.error(`FAILED ${name}.jpg — ${e.message}`); }
}
console.log(failed ? `${failed} photo(s) failed. Run the script again.` : 'All photos saved to assets/img/photos.');
process.exitCode = failed ? 1 : 0;
