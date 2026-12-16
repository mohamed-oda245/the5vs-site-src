#!/usr/bin/env node
// The site every outreach link points at, and the only place a price is published.
// Nothing here is tested today, and the failures that matter are silent: two pages
// that disagree on the price, a retired price that creeps back, a claim we cannot
// back, or a promise that has quietly expired. All of those load fine.
//
//   node test/site.test.js

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const pages = {
  ar: read('index.html'),
  en: read('en/index.html'),
  about: read('about/index.html'),
  enAbout: read('en/about/index.html'),
};

function read(rel) {
  const p = path.join(ROOT, rel);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
}

let pass = 0;
let fail = 0;
const ok = (name, cond, detail) => {
  if (cond) {
    pass++;
    console.log(`PASS  ${name}`);
  } else {
    fail++;
    console.log(`FAIL  ${name}${detail ? ' -> ' + detail : ''}`);
  }
};
const text = (html) => (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

// The one published price: 1,500 a month, no setup fee, first invoice after two weeks.
// It is stated on the Arabic page and the English page, and the two must agree.
const APPROVED_PRICE = /1,500/;
const RETIRED_PRICE = /9,000|9000|٩٠٠٠|٩٬٠٠٠/;

const ar = text(pages.ar);
const en = text(pages.en);

ok('the Arabic page states the approved price', APPROVED_PRICE.test(ar), 'no 1,500 on index.html');
ok('the English page states the approved price', APPROVED_PRICE.test(en), 'no 1,500 on en/index.html');
ok('the two pages quote the same number',
  (ar.match(/\b\d[\d,]{2,}\b/g) || []).sort().join() === (en.match(/\b\d[\d,]{2,}\b/g) || []).sort().join(),
  `Arabic: ${(ar.match(/\b\d[\d,]{2,}\b/g) || []).join(' ')} | English: ${(en.match(/\b\d[\d,]{2,}\b/g) || []).join(' ')}`);
ok('the retired 9,000 price appears nowhere',
  !Object.values(pages).some((h) => RETIRED_PRICE.test(text(h))), 'a page still carries 9,000');

// Claims we cannot back. These were on the site once and were removed by hand.
const UNBACKED = [/\+?\d+(\.\d+)?\s?%/, /\b\d+(\.\d+)?\s?x\b/, /no client ever left unhappy/i,
  /case stud(y|ies)/i, /ضاعفنا|زيادة بنسبة|أضعاف/];
ok('no percentage, multiplier or testimonial claim on any page',
  !Object.entries(pages).some(([, h]) => UNBACKED.some((re) => re.test(text(h)))),
  'a claim that needs a client behind it is back');

ok('both pages still say there are no client results yet',
  /No client results yet|no clients whose names/i.test(en) && /مفيش عندنا عملاء|مفيش نتائج عملاء/.test(ar),
  'the honesty line is gone, so a result could be added without anyone deciding');

// The price lock is time-boxed, so the site has to be looked at when the box closes.
const deadline = new Date('2026-12-31T00:00:00+02:00');
const now = new Date();
ok('the "starts before 31 December" promise has not expired',
  now < deadline, 'the cutoff has passed in Cairo; remove or replace the offer before publishing');

// Internal links must point at files that exist: a rename should not ship a 404.
const internal = new Set();
for (const [name, html] of Object.entries(pages)) {
  for (const m of (html || '').matchAll(/href="([^"#]+)"/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:|wa\.me)/.test(href)) continue;
    const clean = href.split('?')[0];
    const file = clean.endsWith('/') ? path.join(ROOT, clean, 'index.html') : path.join(ROOT, clean);
    if (!fs.existsSync(file)) internal.add(`${name}: ${href}`);
  }
}
ok('all internal links point to files the repo can rebuild', internal.size === 0, [...internal].join(', '));
ok('the About page switches to the English homepage',
  [...(pages.about || '').matchAll(/<a\b[^>]*class="lang"[^>]*href="([^"]+)"/g)]
    .map((m) => m[1]).join(',') === '/en/,/en/', 'check both English links in about/index.html');

const existing = Object.entries(pages).filter(([, h]) => h);
ok('every page in the repo has a title, a language and a direction',
  existing.every(([, h]) => /<title>[^<]+<\/title>/.test(h) && /<html[^>]+lang=/.test(h) && /<html[^>]+dir="(?:ltr|rtl)"/.test(h)),
  existing.filter(([, h]) => !/<title>[^<]+<\/title>/.test(h)).map(([k]) => k).join(', '));

ok('the WhatsApp number on the site is the verified one',
  /201552669559/.test(pages.ar) && !/wa\.me\/20(?!1552669559)\d{9}/.test(pages.ar),
  'a different WhatsApp number is on the page');

ok('no key, token or placeholder text in the site',
  !Object.values(pages).some((h) => /(sk-[A-Za-z0-9]{10,}|api[_-]?key\s*[:=]\s*["'][^"']{8,}|TODO|lorem ipsum)/i.test(h)),
  'a secret or a placeholder is on a public page');

console.log(`\n${pass} checks pass, ${fail} fail, ${pass + fail} total`);
process.exit(fail === 0 ? 0 : 1);
