import { before, after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

let server, browser, page, base;
const files = new Map([
  ['/mermaid.js', 'src/vendor/mermaid.min.js'],
  ['/renderer.mjs', 'src/mermaid-renderer.mjs'],
  ['/viewer.mjs', 'src/mermaid-viewer.mjs'],
]);
const fixture = `<!doctype html><meta charset="utf-8"><main id="preview"></main>
<section id="viewer" hidden><div id="canvas" style="width:900px;height:600px;overflow:hidden;position:relative">
<div id="content" style="position:absolute;transform-origin:0 0"></div></div>
<button id="out">-</button><button id="reset">100%</button><button id="in">+</button>
<button id="fit">Adatta</button><button id="close">Chiudi</button></section>
<script src="/mermaid.js"></script><script type="module" src="/fixture.mjs"></script>`;
const script = `import {createMermaidRenderer} from '/renderer.mjs';
import {createMermaidViewer} from '/viewer.mjs';
const preview=document.getElementById('preview');
window.version=0;
const renderer=createMermaidRenderer({preview,isCurrent:v=>v===window.version});
window.draw=async source=>{
  const pre=document.createElement('pre'),code=document.createElement('code');
  code.className='language-mermaid';code.textContent=source;pre.append(code);preview.replaceChildren(pre);
  await renderer.renderMermaidBlocks(++window.version);
};
const byId=id=>document.getElementById(id);
window.viewer=createMermaidViewer({mermaidViewer:byId('viewer'),mermaidViewerCanvas:byId('canvas'),
  mermaidViewerContent:byId('content'),mermaidZoomOutBtn:byId('out'),mermaidZoomResetBtn:byId('reset'),
  mermaidZoomInBtn:byId('in'),mermaidFitBtn:byId('fit'),mermaidCloseBtn:byId('close')});
window.viewer.setupMermaidViewer();window.ready=true;`;

before(async () => {
  server = createServer(async (request, response) => {
    try {
      const file = files.get(request.url);
      if (request.url === '/') {
        response.setHeader('content-type', 'text/html; charset=utf-8');
        response.end(fixture);
      } else if (request.url === '/fixture.mjs' || file) {
        response.setHeader('content-type', 'text/javascript; charset=utf-8');
        response.end(file ? await readFile(file) : script);
      } else {
        response.writeHead(404).end();
      }
    } catch { response.writeHead(500).end(); }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL || undefined });
  page = await browser.newPage();
  await page.route('**/*', (route) => route.request().url().startsWith(`${base}/`) ? route.continue() : route.abort());
});

beforeEach(async () => {
  await page.goto(base);
  await page.waitForFunction(() => window.ready);
});

after(async () => {
  await browser?.close();
  if (server) await new Promise((resolve) => server.close(resolve));
});

for (const [name, source, label] of [
  ['flowchart', 'flowchart LR\nA[Apri] --> B[Salva]', 'Salva'],
  ['sequenza', 'sequenceDiagram\nAlice->>Bob: Ciao', 'Alice'],
  ['classi', 'classDiagram\nDocumento <|-- Appunto', 'Documento'],
  ['gantt', 'gantt\ndateFormat YYYY-MM-DD\nsection Progetto\nBozza :a1, 2026-11-01, 2d', 'Bozza'],
]) {
  test(`il runtime distribuito renderizza un diagramma ${name}`, async () => {
    await page.evaluate((text) => window.draw(text), source);
    assert.equal(await page.locator('#preview svg').count(), 1);
    assert.match(await page.locator('#preview').textContent(), new RegExp(label));
    assert.equal(await page.locator('.mermaid-error').count(), 0);
  });
}

test('le formule usano il KaTeX del bundle aggiornato', async () => {
  await page.evaluate(() => window.draw('flowchart LR\nA["$$E=mc^2$$"] --> B[Fisica]'));
  assert.equal(await page.locator('#preview svg').count(), 1);
  assert.ok(await page.locator('#preview .katex').count() > 0);
  assert.equal(await page.locator('.mermaid-error').count(), 0);
});

test('un diagramma invalido mostra il sorgente senza interrompere il renderer', async () => {
  const source = 'questo non è un diagramma Mermaid <script>window.compromised=true</script>';
  await page.evaluate((text) => window.draw(text), source);
  assert.equal(await page.locator('.mermaid-error').count(), 1);
  assert.equal(await page.locator('.mermaid-error code').textContent(), source);
  assert.equal(await page.evaluate(() => window.compromised), undefined);
  await page.evaluate(() => window.draw('flowchart LR\nA-->B'));
  assert.equal(await page.locator('#preview svg').count(), 1);
});

test('HTML ostile e direttive del documento non abilitano eventi o script', async () => {
  const source = `%%{init: {'securityLevel': 'loose'}}%%\nflowchart LR\nA["<img src=x onerror=window.compromised=true>"] --> B[Fine]`;
  await page.evaluate((text) => window.draw(text), source);
  assert.equal(await page.locator('#preview svg').count(), 1);
  assert.equal(await page.locator('#preview script, #preview [onerror], #preview [onload]').count(), 0);
  assert.equal(await page.evaluate(() => window.compromised), undefined);
});

test('una risposta obsoleta non sostituisce il diagramma corrente', async () => {
  await page.evaluate(async () => {
    const previous = window.draw('flowchart LR\nA[Vecchio]-->B');
    const current = window.draw('flowchart LR\nA[Corrente]-->B');
    await Promise.all([previous, current]);
  });
  assert.match(await page.locator('#preview').textContent(), /Corrente/);
  assert.doesNotMatch(await page.locator('#preview').textContent(), /Vecchio/);
});

test('il viewer mantiene zoom e pan e Adatta ripristina la vista iniziale', async () => {
  await page.evaluate(async () => {
    await window.draw('flowchart LR\nA[Apri]-->B[Salva]');
    window.viewer.openMermaidViewer(document.querySelector('#preview svg').outerHTML);
  });
  await page.waitForFunction(() => document.getElementById('content').style.transform.includes('scale'));
  const initial = await page.locator('#content').evaluate((element) => element.style.transform);
  await page.locator('#in').click();
  await page.mouse.move(400, 300);
  await page.mouse.down();
  await page.mouse.move(550, 400);
  await page.mouse.up();
  assert.notEqual(await page.locator('#content').evaluate((element) => element.style.transform), initial);
  await page.locator('#fit').click();
  assert.equal(await page.locator('#content').evaluate((element) => element.style.transform), initial);
  await page.locator('#close').click();
  assert.equal(await page.locator('#viewer').isVisible(), false);
  assert.equal(await page.locator('#content svg').count(), 0);
});
