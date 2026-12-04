#!/usr/bin/env node
/*
 * Verity home v2 MOCKUP — preview build for private hosting (a claude.ai Artifact).
 * No dependencies. Run from anywhere:  node mockups/home-v2/build-preview.mjs
 *
 * Writes mockups/home-v2/preview/ (generated, git-ignored):
 *   page.html  the mockup with no <!doctype>/<html>/<head>/<body> tags (the host adds its own),
 *              all CSS inlined (styles.css + mock.css), all JS inlined at the end
 *   img/…      the pictures the page uses, at relative paths
 *   assets/…   Vera portrait, App Store badge and QR, the Verity mark
 * Fails (exit 1) if page.html still points outside the folder, at an absolute path, at an
 * external stylesheet or script, at href="#", or if mock.css's Light/Dark override has drifted
 * from the live styles.css token values.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SITE = join(HERE, '..', '..');
const OUT = join(HERE, 'preview');
const problems = [];

const html = readFileSync(join(HERE, 'index.html'), 'utf8');
const stylesCss = readFileSync(join(SITE, 'styles.css'), 'utf8');
const mockCss = readFileSync(join(HERE, 'mock.css'), 'utf8');
const mockJs = readFileSync(join(HERE, 'mock.js'), 'utf8');

/* ---------- 1. Token drift check: mock.css forced states vs live styles.css ---------- */
function blockAfter(css, startIdx) {
  const open = css.indexOf('{', startIdx);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') { depth--; if (depth === 0) return css.slice(open + 1, i); }
  }
  throw new Error('unbalanced CSS braces');
}
function tokens(body) {
  const out = {};
  const clean = body.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of clean.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].replace(/\s+/g, ' ').trim();
  return out;
}
const liveLight = tokens(blockAfter(stylesCss, stylesCss.indexOf(':root {')));
const liveDarkMedia = blockAfter(stylesCss, stylesCss.indexOf('@media (prefers-color-scheme: dark) {\n  :root {'));
const liveDark = {};
for (const m of liveDarkMedia.matchAll(/:root\s*\{([^}]*)\}/g)) Object.assign(liveDark, tokens(m[1]));
const forcedDark = tokens(blockAfter(mockCss, mockCss.indexOf(':root[data-theme="dark"] {')));
const forcedLight = tokens(blockAfter(mockCss, mockCss.indexOf(':root[data-theme="light"] {')));
const mockLight = tokens(blockAfter(mockCss, mockCss.indexOf(':root {')));
const mockDarkIdx = mockCss.indexOf(':root:not([data-theme="light"]) {');
const mockDark = tokens(blockAfter(mockCss, mockDarkIdx));
for (const [k, v] of Object.entries(liveDark)) {
  if (forcedDark[k] !== v) problems.push(`mock.css forced dark ${k} is "${forcedDark[k]}", styles.css dark says "${v}"`);
  if (forcedLight[k] !== liveLight[k]) problems.push(`mock.css forced light ${k} is "${forcedLight[k]}", styles.css light says "${liveLight[k]}"`);
}
for (const [k, v] of Object.entries(mockDark)) {
  if (forcedDark[k] !== v) problems.push(`mock.css forced dark ${k} is "${forcedDark[k]}", mock.css system dark says "${v}"`);
  if (!(k in mockLight)) problems.push(`mock.css dark token ${k} has no light value`);
}
// styles.css dark rules that are not tokens: the mockup must not use their classes (only .btn-secondary is mirrored).
for (const cls of ['phone', 'store-badge', 'social-icon', 'fillin']) {
  if (new RegExp(`class="([^"]*\\s)?${cls}(\\s[^"]*)?"`).test(html)) problems.push(`index.html uses .${cls}, whose dark rule in styles.css is not mirrored in mock.css`);
}

/* ---------- 2. Pictures: copy to relative paths ---------- */
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'img'), { recursive: true });
mkdirSync(join(OUT, 'assets'), { recursive: true });

const rename = {
  '../../favicon-96.png': 'assets/verity-mark.png',
  '../../assets/app-store-badge.svg': 'assets/app-store-badge.svg',
  '../../assets/app-store-qr.svg': 'assets/app-store-qr.svg',
  '../../assets/vera-avatar.webp': 'assets/vera-avatar.webp',
};
const copied = new Map();
function place(ref) {
  if (/^(https?:|mailto:|#|data:)/.test(ref)) return ref;
  const to = rename[ref] || ref;
  if (to.startsWith('/') || to.startsWith('../')) { problems.push(`no mapping for ${ref}`); return ref; }
  const from = join(HERE, ref);
  if (!existsSync(from)) { problems.push(`missing file ${ref}`); return ref; }
  if (!copied.has(to)) {
    mkdirSync(dirname(join(OUT, to)), { recursive: true });
    copyFileSync(from, join(OUT, to));
    copied.set(to, from);
  }
  return to;
}

/* ---------- 3. CSS: inline, rewrite url(...) relative to the folder ---------- */
function rewriteUrls(css, cssDirFromHere) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (all, q, u) => {
    if (/^(data:|https?:|#)/.test(u)) { if (/^https?:/.test(u)) problems.push(`external url() in CSS: ${u}`); return all; }
    const refFromHere = relative(HERE, join(HERE, cssDirFromHere, u)).split('\\').join('/');
    return `url("${place(refFromHere)}")`;
  });
}
const stripComments = (c) => c.replace(/\/\*[\s\S]*?\*\//g, '');
const css = [
  '/* styles.css (live site, unchanged apart from comments and url() paths) */',
  rewriteUrls(stripComments(stylesCss), '../..'),
  '/* mock.css */',
  rewriteUrls(stripComments(mockCss), '.'),
  '/* preview wrapper: never scroll sideways */',
  'html, body { overflow-x: clip; }',
].join('\n');

/* ---------- 4. Body: take <body>…</body>, drop the external script, fix paths ---------- */
let body = html.slice(html.indexOf('<body>') + '<body>'.length, html.lastIndexOf('</body>'));
body = body.replace(/\s*<script\b[^>]*\bsrc=[^>]*><\/script>/g, '');
body = body.replace(/\b(src|href|srcset)="([^"]+)"/g, (all, attr, val) => `${attr}="${place(val)}"`);

const page = [
  // title and description come from index.html, so the two can never disagree
  html.match(/<title>[^<]*<\/title>/)[0],
  html.match(/<meta name="description"[^>]*>/)[0],
  '<meta name="robots" content="noindex,nofollow">',
  `<style>\n${css}\n</style>`,
  '<div class="mock-root" lang="en">',
  body.trim(),
  '</div>',
  // the source <html lang="en"> is re-applied to the host's root element
  `<script>\ndocument.documentElement.lang = 'en';\n${mockJs}\n</script>`,
  '',
].join('\n');

/* ---------- 5. Guards ---------- */
const guards = [
  [/\.\.\//, '"../"'],
  [/src="\//, 'src="/'],
  [/href="\//, 'href="/'],
  [/href="#"/, 'href="#"'],
  [/<link\b[^>]*href="https?:/i, 'an external <link>'],
  [/<link\b[^>]*rel="?stylesheet/i, 'a stylesheet <link>'],
  [/<script\b[^>]*\bsrc=/i, 'a <script src>'],
  [/<iframe\b/i, 'an <iframe>'],
  [/<a\b[^>]*\bdownload\b/i, 'an <a download>'],
  [/window\.print|\balert\(|\bconfirm\(|\bprompt\(/, 'print/alert/confirm/prompt'],
  [/\bfetch\(|XMLHttpRequest|@import/, 'fetch/XHR/@import'],
  [/<\/?(html|head|body)\b|<!doctype/i, 'a document skeleton tag'],
  [/\b(src|srcset)="https?:/i, 'an external image or media source'],
];
for (const [re, what] of guards) if (re.test(page)) problems.push(`page.html contains ${what}`);

writeFileSync(join(OUT, 'page.html'), page);

/* ---------- 6. Report ---------- */
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)]);
}
let total = 0;
const rows = walk(OUT).filter((f) => !f.endsWith('_check.html')).sort().map((f) => {
  const size = statSync(f).size; total += size;
  return `${(size / 1024).toFixed(1).padStart(8)} KB  ${relative(OUT, f)}`;
});
console.log(`preview/ (${rows.length} files)`);
console.log(rows.join('\n'));
console.log(`${(total / 1024).toFixed(1).padStart(8)} KB  total`);

if (problems.length) {
  console.error('\nFAILED:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('\nOK: no ../, no absolute paths, no external CSS/JS, no href="#", tokens match styles.css.');
