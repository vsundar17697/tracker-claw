#!/usr/bin/env node
// Bundles the phone app into ONE self-contained HTML file (no server, works offline):
//   shasn/build/ballot-fever.html   — open directly in any browser, AirDrop/WhatsApp it to a phone
//   shasn/build/artifact.html       — same page without <html>/<head>/<body>, for hosted publishing
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACKS } from '../packs/index.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const TITLE = 'SHASN';

// Turn an ES module into an IIFE that returns its exports. Imports become
// destructuring from previously bundled modules.
const MODULES = [['core', 'engine/core.mjs'], ['voters', 'engine/voters.mjs'], ['sim', 'engine/sim.mjs']];
const exportsOf = {};
function wrap(name, file) {
  let src = read(file);
  const imports = [];
  src = src.replace(/^import\s*\{([^}]+)\}\s*from\s*'\.\/(\w+)\.mjs';\s*$/gm, (_, names, mod) => {
    imports.push(`const {${names}} = M_${mod};`);
    return '';
  });
  if (/^import /m.test(src)) throw new Error(`${file}: unsupported import form`);
  const names = [];
  src = src.replace(/^export\s+(function|const|let|class)\s+([A-Za-z_$][\w$]*)/gm, (_, kw, id) => { names.push(id); return `${kw} ${id}`; });
  exportsOf[name] = names;
  return `const M_${name} = (() => {\n${imports.join('\n')}\n${src}\nreturn { ${names.join(', ')} };\n})();`;
}

const engine = MODULES.map(([n, f]) => wrap(n, f)).join('\n\n');
const expose = MODULES.map(([n]) => `const { ${exportsOf[n].join(', ')} } = M_${n};`).join('\n');
const data = { packs: PACKS, built: new Date().toISOString().slice(0, 10) };
const js = `(() => {\n'use strict';\n${engine}\n${expose}\nconst DATA = ${JSON.stringify(data)};\n${read('app/app.js')}\n})();`;
const css = read('app/style.css');

const head = `<title>${TITLE}</title>
<meta name="claude:search" content="A pass-the-phone companion for the political board game SHASN, with twelve packs of controversial yes-or-no policy questions on AI, war, climate, money, migration, culture wars and more. Players read cards aloud, pick answers blind, track Ideologue powers, Headlines, Conspiracies and zone majorities, and see a final alignment compass. Dark campaign-ballot styling with violet ink accents; a party game and debate deck.">
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="Pass-the-phone companion and custom controversial card packs for the board game SHASN.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap">
<style>
${css}
</style>`;
const body = `<div id="app"></div>
<div id="modal-root"></div>
<div id="toast-root"></div>
<script>
${js.replace(/<\/script/gi, '<\\/script')}
</script>`;

mkdirSync(join(root, 'build'), { recursive: true });
writeFileSync(join(root, 'build', 'artifact.html'), `${head}\n${body}\n`);
writeFileSync(join(root, 'build', 'ballot-fever.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#5b2c8f">
${head}
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}[hidden]{display:none!important}</style>
</head>
<body>
${body}
</body>
</html>
`);
const kb = (Buffer.byteLength(`${head}${body}`) / 1024).toFixed(0);
console.log(`built shasn/build/ballot-fever.html + artifact.html (${kb} KB, ${PACKS.reduce((s, p) => s + p.cards.length, 0)} cards)`);
