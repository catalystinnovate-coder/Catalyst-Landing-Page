#!/usr/bin/env node
/*
 * Catalyst site switches.
 *
 * Reads /site-gates.json and rewrites the built site so that anything not yet approved is REMOVED from the
 * output (not just hidden), and anything approved is switched on with one edit.
 *
 *   node scripts/apply-gates.mjs <dir> [--all] [--no-analytics]
 *     <dir>           the folder to process in place (dist after `vite build`, or the local preview copy)
 *     --all           switch every gate on (to review hidden pages locally)
 *     --no-analytics  do not inject the Vercel Analytics snippet (local previews)
 *
 * Markup used in the HTML sources:
 *   <!--gate:name-->  ...  <!--/gate:name-->     kept only when gate "name" is on; "a|b" means either is on
 *   {{key}}                                      replaced with the text value of "key" (from "values")
 * A gate is ON when gates[name] === true, or when values[name] is a non-empty string.
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith('--'));
const ALL = args.includes('--all');
const NO_ANALYTICS = args.includes('--no-analytics');
if (!dir || !fs.existsSync(dir)) { console.error('usage: apply-gates.mjs <dir> [--all] [--no-analytics]'); process.exit(1); }

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'site-gates.json'), 'utf8'));
const gates = cfg.gates || {};
const values = cfg.values || {};

const on0 = (name) => (ALL && name in gates) || gates[name] === true || (typeof values[name] === 'string' && values[name].trim() !== '');
const on = (n) => (n.startsWith('!') ? !on0(n.slice(1)) : on0(n));
const anyOn = (expr) => expr.split('|').some((n) => on(n.trim()));

function walk(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== 'fonts' && e.name !== 'logos') walk(p, out); }
    else if (/\.(html|js|xml|txt)$/.test(e.name)) out.push(p);
  }
  return out;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
let removedBlocks = 0, keptBlocks = 0;
const ANALYTICS = '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script>\n<script defer src="/_vercel/insights/script.js"></script>\n';

for (const file of walk(dir)) {
  const before = fs.readFileSync(file, 'utf8');
  let s = before;

  // 1. gate blocks (repeat so nested blocks with different names resolve)
  const re = /<!--gate:([!A-Za-z0-9_|\-]+)-->([\s\S]*?)<!--\/gate:\1-->/g;
  for (let i = 0; i < 6 && re.test(s); i++) {
    re.lastIndex = 0;
    s = s.replace(re, (_, name, body) => { if (anyOn(name)) { keptBlocks++; return body; } removedBlocks++; return ''; });
    re.lastIndex = 0;
  }

  // 2. text values
  s = s.replace(/\{\{([A-Za-z0-9_]+)\}\}/g, (m, k) => (typeof values[k] === 'string' && values[k].trim() !== '' ? esc(values[k].trim()) : ''));

  // 3. per-gate rewrite rules when a gate is OFF (e.g. send /intensive links to the booking page instead)
  for (const [gate, rules] of Object.entries(cfg.rewriteWhenOff || {})) {
    if (on0(gate)) continue;
    for (const [from, to] of rules) s = s.split(from).join(to);
  }

  // 4. Formspree endpoints and Calendly link
  const formFor = (kind) => (values['formspree_' + kind] || '').trim();
  s = s.replace(/\/\*form:(\w+)\*\/(['"])https:\/\/formspree\.io\/f\/[A-Za-z0-9]+\2/g, (m, kind, q) => {
    const id = formFor(kind); return id ? `${q}https://formspree.io/f/${id}${q}` : m.replace(/^\/\*form:\w+\*\//, '');
  });
  const contactId = formFor('contact');
  if (contactId) s = s.replace(/https:\/\/formspree\.io\/f\/mzedajbl/g, `https://formspree.io/f/${contactId}`);
  s = s.replace(/\/\*form:\w+\*\//g, '');
  if ((values.calendly_url || '').trim()) s = s.split('https://calendly.com/catalystinnovate/30min').join(values.calendly_url.trim());

  // 5. analytics (production build only)
  if (!NO_ANALYTICS && file.endsWith('.html') && gates.analytics === true && !s.includes('/_vercel/insights/script.js')) {
    s = s.replace('</body>', ANALYTICS + '</body>');
  }

  // 5b. Metricool tracking pixel (set values.metricool to the hash; empty = off). Production build only.
  const mhash = (values.metricool || '').trim();
  if (!NO_ANALYTICS && mhash && /^[a-f0-9]+$/i.test(mhash) && file.endsWith('.html') && !s.includes('tracker.metricool.com')) {
    s = s.replace('</body>', `<img src="https://tracker.metricool.com/c3po.jpg?hash=${mhash}" alt="" width="1" height="1" aria-hidden="true" style="position:absolute;width:1px;height:1px;border:0;opacity:0;pointer-events:none">\n</body>`);
  }

  if (s !== before) fs.writeFileSync(file, s);
}

// 6. remove whole files for gates that are off
for (const [gate, files] of Object.entries(cfg.filesWhenOff || {})) {
  if (on0(gate)) continue;
  for (const f of files) { const p = path.join(dir, f); if (fs.existsSync(p)) fs.rmSync(p); }
}

const off = Object.keys(gates).filter((g) => g !== 'analytics' && !on0(g));
console.log(`site gates: ${keptBlocks} blocks kept, ${removedBlocks} removed${ALL ? ' (all on)' : ''}.`);
if (off.length) console.log('  off: ' + off.join(', '));
