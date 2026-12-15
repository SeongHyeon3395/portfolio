import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const indexHtmlPath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const template = fs.readFileSync(indexHtmlPath, 'utf-8');
const { render, renderNoscriptDetails, renderJsonLd } = await import(
  pathToFileURL(ssrEntryPath).href
);

const appHtml = render();
const noscriptHtml = renderNoscriptDetails();
const jsonLdScript = renderJsonLd();

if (!appHtml || !appHtml.includes('박성현')) {
  throw new Error('Prerendered HTML appears empty or missing expected portfolio content.');
}

let renderedHtml = template.replace(
  '</head>',
  `    ${jsonLdScript}\n  </head>`
);

renderedHtml = renderedHtml.replace(
  /<div id="root">[\s\S]*?<\/div>/,
  `<div id="root">${appHtml}</div>\n    ${noscriptHtml}`
);

if (renderedHtml === template) {
  throw new Error('Failed to inject prerendered HTML into #root container.');
}

fs.writeFileSync(indexHtmlPath, renderedHtml, 'utf-8');
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Prerendered dist/index.html (${Buffer.byteLength(renderedHtml, 'utf-8')} bytes)`);
