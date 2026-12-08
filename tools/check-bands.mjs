#!/usr/bin/env node
// check-bands.mjs — the time band bench's data check, run from tools/check-deploys.sh (step 5, 8 Dec 2026).
// The rules are written once, in the bench page's own <script id="band-check"> (experiments/time-band.html); this reads
// that block out of the page and runs it over every band file in cw-deploys/stories/ (band-*.json), against the ids of
// the store's events (stories/deep-time-events.json). So the page and this check can never disagree.
// Usage: node tools/check-bands.mjs [cw-deploys/stories/band-x.json ...]   (no arguments: every band-*.json)
// Prints one ERROR line per fault, naming the file and the kind, in the sentences the page shows. Exit 1 on any fault.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = p => path.relative(root, p);
const page = path.join(root, 'cw-deploys/experiments/time-band.html');
const html = fs.readFileSync(page, 'utf8');
const block = html.match(/<script id="band-check">([\s\S]*?)<\/script>/);
if (!block) { console.log('ERROR ' + rel(page) + ': no <script id="band-check"> to take the rules from'); process.exit(1); }
const ctx = {};
vm.createContext(ctx);
vm.runInContext(block[1], ctx);
if (typeof ctx.cwCheckBand !== 'function') { console.log('ERROR ' + rel(page) + ': its band-check block defines no cwCheckBand'); process.exit(1); }

const storeFile = path.join(root, 'cw-deploys/stories/deep-time-events.json');
const storeIds = JSON.parse(fs.readFileSync(storeFile, 'utf8')).events.map(e => e.id);
const stories = path.join(root, 'cw-deploys/stories');
const files = process.argv.length > 2 ? process.argv.slice(2).map(f => path.resolve(f))
  : fs.readdirSync(stories).filter(f => /^band-.*\.json$/.test(f)).sort().map(f => path.join(stories, f));

let faults = 0;
for (const f of files) {
  let data;
  try { data = JSON.parse(fs.readFileSync(f, 'utf8')); }
  catch (e) { console.log('ERROR ' + rel(f) + ': the file could not be read: ' + e.message); faults++; continue; }
  const r = ctx.cwCheckBand(data, storeIds);
  r.faults.forEach(t => console.log('ERROR ' + rel(f) + ': ' + t));
  faults += r.faults.length;
}
console.log(faults ? 'check-bands: ' + faults + ' fault(s) in the bands’ data; the bench leaves those kinds out'
  : 'check-bands: no faults in the bands’ data (' + files.length + ' file(s))');
process.exit(faults ? 1 : 0);
