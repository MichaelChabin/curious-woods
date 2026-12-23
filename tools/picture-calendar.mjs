// Writes cw-deploys/todays-picture.ics from cw-deploys/js/picture-days.js.
// One all-day entry per day of Today's Picture: its name, its date line, its first
// paragraph and a link to the page. A family's calendar app fetches the file; the site
// learns nothing about who reads it.
// Run from the repository root after days are added:  node tools/picture-calendar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'cw-deploys');
const SITE = 'https://curiouswoods.org/';

const sandbox = {};
new Function('window', fs.readFileSync(path.join(root, 'js/picture-days.js'), 'utf8'))(sandbox);
const days = sandbox.CW_DAYS;

// Day one, read from the page's own script so the two can't disagree.
const m = fs.readFileSync(path.join(root, 'js/picture-today.js'), 'utf8')
  .match(/START\s*=\s*new Date\((\d+),\s*(\d+),\s*(\d+)\)/);
if (!m) throw new Error('START not found in js/picture-today.js');
const start = [Number(m[1]), Number(m[2]), Number(m[3])];

const pad = n => String(n).padStart(2, '0');
const ymd = i => { const d = new Date(Date.UTC(start[0], start[1], start[2] + i)); return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()); };
const esc = s => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
// A line is at most 75 bytes; longer ones continue on a line that begins with a space.
const fold = line => {
  const out = []; let cur = '', bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  out.push(cur);
  return out.join('\r\n ');
};

const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Curious Woods//Today\'s Picture//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
  'X-WR-CALNAME:Today\'s Picture', 'X-WR-CALDESC:One real picture a day from The Curious Woods.',
  'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D'];
days.forEach((d, i) => {
  const link = SITE + 'active/todays-picture.html#day-' + d.id;
  L.push('BEGIN:VEVENT', 'UID:' + d.id + '@curiouswoods.org', 'DTSTAMP:' + ymd(i) + 'T000000Z',
    'DTSTART;VALUE=DATE:' + ymd(i), 'DTEND;VALUE=DATE:' + ymd(i + 1),
    'SUMMARY:' + esc(d.title), 'DESCRIPTION:' + esc(d.when + '\n\n' + d.text[0] + '\n\n' + link),
    'URL:' + link, 'TRANSP:TRANSPARENT',
    // The file says when to tell her: nine in the morning on the day itself. Without
    // this, a calendar app adds its own alert, and Apple's comes the day before.
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(d.title), 'TRIGGER:PT9H', 'END:VALARM',
    'END:VEVENT');
});
L.push('END:VCALENDAR');
const out = path.join(root, 'todays-picture.ics');
fs.writeFileSync(out, L.map(fold).join('\r\n') + '\r\n');
console.log('wrote ' + out + ': ' + days.length + ' days, ' + ymd(0) + ' to ' + ymd(days.length - 1));
