// Adds a content hash to every stylesheet and script link (styles.css?v=1a2b3c4d),
// so browsers fetch the new file as soon as it changes instead of mixing a fresh
// page with a stale cached stylesheet. GitHub Pages caches for 10 minutes.
// Runs as part of `npm run build`; safe to run repeatedly.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const assets = { 'styles.css': 'css/styles.css', 'main.js': 'assets/js/main.js' };
const hashes = Object.fromEntries(
    Object.entries(assets).map(([name, path]) => [
        name,
        createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 8),
    ]),
);

const pages = [
    ...readdirSync('.').filter((f) => f.endsWith('.html')),
    ...readdirSync('projects').filter((f) => f.endsWith('.html')).map((f) => `projects/${f}`),
];

for (const page of pages) {
    const before = readFileSync(page, 'utf8');
    let after = before;
    for (const [name, hash] of Object.entries(hashes)) {
        const escaped = name.replace('.', '\\.');
        after = after.replace(new RegExp(`(${escaped})(\\?v=[0-9a-f]+)?(")`, 'g'), `$1?v=${hash}$3`);
    }
    if (after !== before) {
        writeFileSync(page, after);
        console.log(`stamped ${page}`);
    }
}
