import { createHash } from 'node:crypto';
import { readdir, readFile, stat } from 'node:fs/promises';
import { basename, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const base = process.env.GITHUB_ACTIONS === 'true' ? '/bancaprofilo-www' : '';
const issues = [];

async function filesIn(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await filesIn(path));
    else result.push(path);
  }
  return result;
}

try {
  await stat(dist);
} catch {
  console.error('Output validation failed: dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

const outputFiles = await filesIn(dist);
// CI keeps only fingerprints in Git; the original internal documents stay local.
const sourceFingerprints = JSON.parse(await readFile(join(root, 'docs', 'Riferimenti', 'source-fingerprints.json'), 'utf8'));
if (sourceFingerprints.length !== 5
  || new Set(sourceFingerprints.map((source) => source.name)).size !== 5
  || sourceFingerprints.some((source) => !/^[a-f0-9]{64}$/.test(source.sha256))) {
  issues.push('Permanent reference fingerprints are incomplete or invalid.');
}
const referenceFiles = (await filesIn(join(root, 'docs', 'Riferimenti')))
  .filter((file) => ['.pdf', '.pptx', '.xlsx', '.docx'].includes(extname(file).toLowerCase()));
if (process.env.GITHUB_ACTIONS !== 'true' && referenceFiles.length < 5) {
  issues.push('Permanent references are incomplete: expected the five source documents.');
}
const localHashes = await Promise.all(referenceFiles.map(async (file) => (
  createHash('sha256').update(await readFile(file)).digest('hex')
)));
for (const [index, file] of referenceFiles.entries()) {
  const expected = sourceFingerprints.find((source) => source.name === basename(file));
  if (!expected || expected.sha256 !== localHashes[index]) {
    issues.push(`Reference fingerprint mismatch: ${basename(file)}.`);
  }
}
const referenceNames = new Set(sourceFingerprints.map((source) => source.name.toLowerCase()));
const referenceHashes = new Set([...sourceFingerprints.map((source) => source.sha256), ...localHashes]);

for (const file of [...await filesIn(join(root, 'public')), ...outputFiles]) {
  const name = relative(root, file).replaceAll('\\', '/');
  const hash = createHash('sha256').update(await readFile(file)).digest('hex');
  if (referenceNames.has(basename(file).toLowerCase())
    || referenceHashes.has(hash)
    || /(?:^|\/)docs\/riferimenti(?:\/|$)/i.test(name)) {
    issues.push(`${name}: internal reference must not be published.`);
  }
}

const htmlFiles = outputFiles.filter((file) => extname(file) === '.html');
const localReferences = new Set(outputFiles.map((file) => relative(dist, file).replaceAll('\\', '/')));
const robotsPath = join(dist, 'robots.txt');

if (htmlFiles.length === 0) {
  console.error('Output validation failed: no HTML pages were generated.');
  process.exit(1);
}

const robots = await readFile(robotsPath, 'utf8').catch(() => null);
if (!robots) {
  issues.push('robots.txt is missing from dist/.');
} else if (process.env.GITHUB_ACTIONS === 'true') {
  if (!robots.includes('Allow: /') || /Disallow:\s*\//i.test(robots) || robots.includes('Sitemap:')) {
    issues.push('Preview robots.txt must allow crawling to read noindex and omit the production sitemap.');
  }
} else if (!robots.includes('Allow: /') || !robots.includes('Sitemap: https://tinaba.bancaprofilo.it/sitemap.xml')) {
  issues.push('Production robots.txt must allow indexing and expose the canonical sitemap.');
}

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const name = relative(root, file);
  if (base) {
    const directives = [...html.matchAll(/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["']([^"']*)["'])[^>]*>/gi)]
      .map((match) => match[1].toLowerCase().split(/\s*,\s*/));
    if (!directives.length || directives.some((tokens) => !tokens.includes('noindex') || tokens.includes('index'))) {
      issues.push(`${name}: preview HTML must explicitly use noindex.`);
    }
  }
  for (const match of html.matchAll(/(?:href|src)="([^"#?]+)"/g)) {
    const reference = match[1];
    if (!reference.startsWith('/') || reference.startsWith('//')) continue;
    const path = reference.replace(new RegExp(`^${base}`), '').replace(/^\//, '');
    const candidates = [path, `${path}index.html`];
    if (!candidates.some((candidate) => localReferences.has(candidate))) {
      issues.push(`${name}: missing local reference ${reference}`);
    }
  }
}

if (issues.length) {
  console.error(issues.join('\n'));
  process.exit(1);
}

console.log(`Output validation OK: ${htmlFiles.length} HTML pages checked.`);
