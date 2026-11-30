import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, relative, extname } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
let failures = 0;
function fail(message) {
  console.error(message);
  failures++;
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    if (entry.name === 'vendor') continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) result.push(...await walk(path));
    else result.push(path);
  }
  return result;
}

const sources = (await Promise.all(['src', 'tools', 'tests'].map(walk))).flat();
for (const file of sources.filter((path) => ['.js', '.mjs'].includes(extname(path)))) {
  const check = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (check.status !== 0) fail(`${relative(root, file)}: ${check.stderr || check.error}`);
}

const version = spawnSync(process.execPath, ['tools/check-desktop-version.mjs'], { encoding: 'utf8' });
if (version.status !== 0) fail(version.stderr || String(version.error));

const docs = [
  'README.md', 'CONTRIBUTING.md', 'SECURITY.md', 'LICENSE-ASSETS.md',
  'THIRD_PARTY_NOTICES.md', 'CHANGELOG.md', 'mobile/README.md',
  ...(await walk('docs')).filter((path) => path.endsWith('.md')),
];
for (const file of docs) {
  const text = (await readFile(file, 'utf8')).replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '');
  const targets = [
    ...Array.from(text.matchAll(/\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g), (match) => match[1]),
    ...Array.from(text.matchAll(/\bsrc="([^"]+)"/g), (match) => match[1]),
  ];
  for (const target of targets) {
    if (/^(?:[a-z]+:|#|\/\/)/i.test(target)) continue;
    const path = resolve(file, '..', decodeURIComponent(target.split(/[?#]/)[0]));
    const withinRoot = relative(root, path);
    if (withinRoot.startsWith('..') || resolve(root, withinRoot) !== path) {
      fail(`${file}: collegamento esterno al repository: ${target}`);
      continue;
    }
    try { await stat(path); }
    catch { fail(`${file}: collegamento locale non trovato: ${target}`); }
  }
}

const tracked = spawnSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' });
if (tracked.status !== 0) fail('Impossibile leggere i file versionati con git.');
else {
  for (const file of tracked.stdout.split('\0').filter(Boolean)) {
    if (/(?:^|\/)(?:\.env(?:\..+)?|key\.properties)$|\.(?:p12|pfx|jks|keystore|key)$/i.test(file)
        && !/\.env\.(?:example|sample)$/.test(file)) {
      fail(`${file}: possibile file di credenziali versionato`);
      continue;
    }
    const data = await readFile(file);
    if (data.includes(0) || data.length > 2_000_000) continue;
    const content = data.toString('utf8');
    if (/^-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/m.test(content)
        || /\b(?:gh[pousr]_[a-zA-Z0-9]{36,}|github_pat_[a-zA-Z0-9_]{40,}|AKIA[A-Z0-9]{16})\b/.test(content)) {
      fail(`${file}: possibile chiave privata o token; valore omesso`);
    }
  }
}

if (failures) process.exitCode = 1;
else console.log('Sintassi, versioni, collegamenti locali e controllo credenziali: OK.');
