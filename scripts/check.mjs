import { readFile, access } from 'node:fs/promises';

const htmlFiles = ['index.html', 'privacy.html', 'chicago-nonprofit-technology.html'];
const required = [...htmlFiles, 'styles.css', 'script.js', 'favicon.svg', 'social-card.svg', 'robots.txt', 'sitemap.xml', 'vercel.json'];
await Promise.all(required.map((file) => access(file)));

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  if (!/<title>[^<]+<\/title>/i.test(html)) throw new Error(`${file}: missing title`);
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) throw new Error(`${file}: missing description`);
  if (!/<h1(?:\s[^>]*)?>/i.test(html)) throw new Error(`${file}: missing h1`);
}

const config = JSON.parse(await readFile('vercel.json', 'utf8'));
if (!Array.isArray(config.headers)) throw new Error('vercel.json: headers missing');

const index = await readFile('index.html', 'utf8');
const forbidden = ['lorem ipsum', 'customer logo', 'guaranteed savings'];
for (const phrase of forbidden) {
  if (index.toLowerCase().includes(phrase)) throw new Error(`index.html contains forbidden placeholder/claim: ${phrase}`);
}

console.log(`Checked ${required.length} required files and ${htmlFiles.length} HTML documents.`);
