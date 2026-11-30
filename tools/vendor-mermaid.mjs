import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';

const source = resolve('node_modules', 'mermaid', 'dist', 'mermaid.min.js');
const target = resolve('src', 'vendor', 'mermaid.min.js');

await mkdir(dirname(target), { recursive: true });
await copyFile(source, target);
await copyFile(resolve('node_modules', 'mermaid', 'LICENSE'), resolve('src', 'vendor', 'MERMAID-LICENSE.txt'));

// Preserve the notices shipped with the installed runtime dependencies too.
// The prebuilt Mermaid bundle already embeds legal comments; keep it unmodified.
const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
const notices = ['Licenze delle dipendenze npm di runtime installate.\nI testi seguenti conservano lingua e contenuto upstream.'];
for (const [directory, entry] of Object.entries(lock.packages)) {
  if (!directory || entry.dev) continue;
  const manifest = JSON.parse(await readFile(join(directory, 'package.json'), 'utf8'));
  notices.push(`\n=== ${manifest.name} ${manifest.version} ===\nLicenza dichiarata: ${entry.license || manifest.license || 'vedere upstream'}`);
  const repository = typeof manifest.repository === 'string' ? manifest.repository : manifest.repository?.url;
  if (repository) notices.push(`Sorgente: ${repository}`);
  for (const file of (await readdir(directory, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    if (!file.isFile() || !/^(?:licen[cs]e|copying|notice)(?:[.-]|$)/i.test(file.name)) continue;
    notices.push(`\n--- ${file.name} ---\n${await readFile(join(directory, file.name), 'utf8')}`);
  }
}
await writeFile(resolve('src', 'vendor', 'DEPENDENCY-LICENSES.txt'), notices.join('\n') + '\n');

console.log('Mermaid runtime copiato in src/vendor/mermaid.min.js');
