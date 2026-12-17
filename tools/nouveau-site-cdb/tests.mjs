import chromiumPkg from '/tmp/pwt/node_modules/@sparticuz/chromium/build/index.js';
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'fs';

const ROOT = 'http://localhost:8765';
const VERSION = process.env.CDB_VERSION || ''; // '' = V3 (racine), sinon v4, v5 ou v6
const BASE = ROOT + '/nouveau-site-cdb/' + (VERSION ? VERSION + '/' : '');
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass: !!pass, detail }); };

const b = await chromium.launch({ executablePath: await chromiumPkg.executablePath(), args: chromiumPkg.args, headless: true });

// 1. Crawl every page: links, images, console errors
const ctx = await b.newContext({ viewport: { width: 1280, height: 860 } });
await ctx.addInitScript(() => { try { sessionStorage.setItem('cdb-seen', '1'); } catch (e) {} });
const page = await ctx.newPage();
const consoleErrs = [];
page.on('pageerror', e => consoleErrs.push(page.url() + ' :: ' + e.message));
page.on('console', m => { if (m.type() === 'error' && !/maps\.google|google\.com\/maps|fonts\.g/.test(m.text())) consoleErrs.push(page.url() + ' :: ' + m.text()); });

const seen = new Set(); const queue = [BASE]; const external = new Map(); const broken = [];
let imgFail = [], pages = 0, lazyOnly = 0;
while (queue.length) {
  const url = queue.shift(); if (seen.has(url)) continue; seen.add(url);
  const resp = await page.goto(url, { waitUntil: 'load' });
  if (!resp || resp.status() !== 200) { broken.push(url + ' -> ' + (resp && resp.status())); continue; }
  if (!url.endsWith('/') ) continue;
  pages++;
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } });
  await page.waitForTimeout(300);
  const info = await page.evaluate(() => ({
    links: [...document.querySelectorAll('a[href]')].map(a => ({ href: a.href, raw: a.getAttribute('href'), cta: a.dataset.cta || '', target: a.target })),
    imgs: [...document.querySelectorAll('img')].map(i => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 })),
    h1: document.querySelectorAll('h1').length,
    title: document.title,
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { JSON.parse(s.textContent); return true; } catch (e) { return false; } }),
  }));
  if (info.h1 !== 1) broken.push(url + ' has ' + info.h1 + ' h1');
  if (info.ld.some(x => !x)) broken.push(url + ' invalid JSON-LD');
  for (const i of info.imgs.filter(i => !i.ok)) { const st = await page.evaluate(async (u) => (await fetch(u)).status, i.src); if (st !== 200) imgFail.push(url + ' img ' + i.src + ' ' + st); else lazyOnly++; }
  for (const l of info.links) {
    const h = l.href.split('#')[0];
    if (h.startsWith(BASE)) { if (!seen.has(h)) queue.push(h); }
    else external.set(l.raw, (external.get(l.raw) || new Set()).add(l.cta + (l.target ? '|' + l.target : '')));
  }
}
ok('Pages internes trouvées et ouvertes (code 200)', broken.length === 0 && pages >= 28, `${pages} pages; problèmes: ${broken.join('; ') || 'aucun'}`);
ok('Toutes les images se chargent', imgFail.length === 0, imgFail.slice(0, 5).join('; ') || `toutes présentes (${lazyOnly} vérifiées par téléchargement car chargées seulement au défilement)`);

const ext = [...external.keys()];
const expect = {
  tel: 'tel:+14186633333',
  mail: 'mailto:reception@centredentaireblanchette.ca',
  messenger: 'https://m.me/119052761557792?ref=bouton_rdv',
};
const bad = ext.filter(h => !(h === expect.tel || h.startsWith(expect.mail) || h === expect.messenger || h.startsWith('https://www.google.com/maps') || h.startsWith('https://www.facebook.com/') || h.startsWith('https://fonts.') || h.startsWith('#')));
ok('Liens externes : seulement téléphone, courriel, Messenger, Google Maps, Facebook', bad.length === 0, bad.join(' ; ') || ext.length + ' liens externes distincts');
ok('Téléphone : tel:+14186633333 présent', ext.includes(expect.tel));
ok('Courriel : reception@centredentaireblanchette.ca', ext.some(h => h.startsWith(expect.mail)));
ok('Messenger s’ouvre dans un nouvel onglet', [...(external.get(expect.messenger) || [])].every(v => v.includes('_blank')), [...(external.get(expect.messenger) || [])].join(','));

// 2. Assets & SEO files
// (fichiers communs à toutes les versions : à la racine de /nouveau-site-cdb/)
const SHARED = ROOT + '/nouveau-site-cdb/';
const files = ['sitemap.xml', 'robots.txt', 'llms.txt', 'redirections-301.txt', 'assets/site.css', 'assets/site.js', 'assets/favicon.svg'];
if (VERSION) files.push('assets/versions.css', 'assets/versions.js', `assets/theme-${VERSION}.css`);
for (const f of files) {
  const r = await page.goto(SHARED + f); ok('Fichier ' + f, r && r.status() === 200);
}
const sm = await (await page.goto(SHARED + 'sitemap.xml')).text();
ok('Plan du site : 28 adresses', (sm.match(/<loc>/g) || []).length === 28, (sm.match(/<loc>/g) || []).length + ' adresses');

// 3. Interactions (desktop)
const p = await ctx.newPage();
const pErr = []; p.on('pageerror', e => pErr.push(e.message));
await p.goto(BASE + 'equipe/', { waitUntil: 'load' }); await p.waitForTimeout(800);
const total = await p.$$eval('.member', els => els.length);
await p.click('.chip[data-filter="hygienistes"], .chip[data-filter="hygieniste"]').catch(() => {});
await p.waitForTimeout(900);
const visibleHyg = await p.$$eval('.member', els => els.filter(e => !e.classList.contains('is-hidden')).length);
ok('Équipe : filtre « Hygiénistes »', total === 10 && visibleHyg === 4, `${total} membres, ${visibleHyg} visibles après le filtre`);
await p.click('.chip[data-filter="all"]'); await p.waitForTimeout(700);
const btn = await p.$('.member[aria-haspopup]');
await btn.click(); await p.waitForTimeout(1100);
const bioOpen = await p.evaluate(() => { const d = document.querySelector('.bio'); return !!d && (d.open || d.classList.contains('open')); });
const bioName = await p.$eval('.bio h2, .bio .bt h2, .bio [data-name]', el => el.textContent.trim()).catch(() => '');
ok('Équipe : la fiche biographique s’ouvre', bioOpen && bioName.length > 3, bioName);
await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900);
const bioName2 = await p.$eval('.bio h2, .bio .bt h2, .bio [data-name]', el => el.textContent.trim()).catch(() => '');
ok('Équipe : flèche droite passe à la personne suivante', bioName2 && bioName2 !== bioName, bioName2);
await p.keyboard.press('Escape'); await p.waitForTimeout(900);
const bioClosed = await p.evaluate(() => { const d = document.querySelector('.bio'); return !(d.open || d.classList.contains('open')); });
ok('Équipe : Échap ferme la fiche', bioClosed);
await p.goto(BASE, { waitUntil: 'load' }); await p.goto(BASE + 'equipe/#ariane-dore', { waitUntil: 'load' }); await p.waitForTimeout(1400);
const deep = await p.$eval('.bio', d => (d.open || d.classList.contains('open')) ? d.textContent : '').catch(() => '');
ok('Équipe : lien direct #ariane-dore ouvre la bonne fiche', /Ariane/.test(deep));

// chat mock
await p.goto(BASE, { waitUntil: 'load' }); await p.waitForTimeout(800);
await p.click('.chat-fab'); await p.waitForTimeout(1800);
const greet = await p.$eval('.chat', el => el.textContent).catch(() => '');
ok('Clavardage : s’ouvre avec le message de Brigitte', /Brigitte/.test(greet));
const opts = await p.$$('.chat button[data-q]');
let optCount = opts.length;
if (optCount) { await opts[0].click(); await p.waitForTimeout(1400); }
const chatLinks = await p.$$eval('.chat a[href]', as => as.map(a => a.getAttribute('href')));
ok('Clavardage : un choix mène à Messenger / téléphone / courriel', chatLinks.some(h => h.startsWith('https://m.me/')) && chatLinks.some(h => h.startsWith('tel:')), `${optCount} choix; liens: ${[...new Set(chatLinks)].join(', ')}`);
const inp = await p.$('.chat input[type="text"], .chat textarea, .chat input:not([type])');
if (inp) { await inp.fill('Bonjour'); await inp.press('Enter'); await p.waitForTimeout(1500); }
const afterType = await p.$eval('.chat', el => el.textContent).catch(() => '');
ok('Clavardage : une question écrite reçoit une réponse « maquette »', /maquette/i.test(afterType));

// contact form
await p.goto(BASE + 'contact/', { waitUntil: 'load' }); await p.waitForTimeout(800);
await p.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
const form = await p.$('form');
await p.click('form button[type="submit"]'); await p.waitForTimeout(500);
const invalid = await p.$$eval('form [aria-invalid="true"], form .err, form :invalid', els => els.length);
ok('Formulaire : refuse un envoi vide et montre les erreurs', invalid > 0, invalid + ' champs signalés');
const fields = await p.$$eval('form input, form textarea, form select', els => els.map(e => ({ n: e.name, t: e.type, tag: e.tagName })));
for (const f of fields) {
  const sel = `form [name="${f.n}"]`;
  if (f.t === 'checkbox') { await p.check(sel).catch(() => {}); continue; }
  if (f.tag === 'SELECT') { await p.selectOption(sel, { index: 1 }).catch(() => {}); continue; }
  if (f.t === 'hidden' || f.t === 'submit') continue;
  const v = f.t === 'email' ? 'test@example.com' : f.t === 'tel' ? '418-555-0100' : (f.n.match(/msg|message/) ? 'Message de test.' : 'Jean Test');
  await p.fill(sel, v).catch(() => {});
}
await p.evaluate(() => { const a = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { window.__opened.push(this.href); }; });
let navigated = '';
p.on('request', r => { if (r.url().startsWith('mailto:')) navigated = r.url(); });
await p.click('form button[type="submit"]'); await p.waitForTimeout(800);
const built = await p.$eval('form', f => f.dataset.mailto || '');
ok('Formulaire : prépare un courriel vers reception@centredentaireblanchette.ca', built.startsWith('mailto:reception@centredentaireblanchette.ca') && /subject=/.test(built), built.slice(0, 120));

// copy button
await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: ROOT });
await p.click('[data-copy]'); await p.waitForTimeout(500);
const toast = await p.$eval('.toast', el => el.textContent).catch(() => '');
ok('Bouton « Copier » confirme la copie', /Copié/.test(toast), toast);
ok('Aucune erreur JavaScript pendant les interactions', pErr.length === 0, pErr.join('; '));
ok('Aucune erreur dans la console sur les 28 pages', consoleErrs.length === 0, consoleErrs.slice(0, 4).join(' | '));

// 4. Mobile
const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
await m.addInitScript(() => { try { sessionStorage.setItem('cdb-seen', '1'); } catch (e) {} });
const mp = await m.newPage();
let overflow = [];
for (const path of ['', 'equipe/', 'soins-dentaires/', 'soins-dentaires/implants-dentaires/', 'a-propos/', 'conseils/', 'contact/']) {
  await mp.goto(BASE + path, { waitUntil: 'load' }); await mp.waitForTimeout(500);
  const w = await mp.evaluate(() => document.documentElement.scrollWidth);
  if (w > 392) overflow.push(path + ' ' + w + 'px');
}
ok('Cellulaire : aucune page plus large que l’écran', overflow.length === 0, overflow.join('; '));
await mp.goto(BASE, { waitUntil: 'load' }); await mp.waitForTimeout(500);
await mp.tap('.burger'); await mp.waitForTimeout(1000);
const menuOpen = await mp.evaluate(() => document.documentElement.classList.contains('menu-open') || document.body.classList.contains('menu-open'));
await mp.tap('.mmenu a[href*="equipe"]'); await mp.waitForURL(/equipe/, { timeout: 5000 }).catch(() => {});
ok('Cellulaire : le menu s’ouvre et mène à la bonne page', menuOpen && /equipe/.test(mp.url()), mp.url());

// 5. Cellulaire : barre d'actions fixe, cibles tactiles, photos d'équipe alignées
const barPages = [];
for (const path of ['', 'equipe/', 'soins-dentaires/laser-solea/', 'conseils/', 'contact/']) {
  await mp.goto(BASE + path, { waitUntil: 'load' }); await mp.waitForTimeout(300);
  await mp.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2)); await mp.waitForTimeout(200);
  const bar = await mp.evaluate(() => {
    const n = document.querySelector('.mbar'); if (!n) return null;
    const r = n.getBoundingClientRect();
    const links = [...n.querySelectorAll('a')].map(a => ({ h: a.getAttribute('href'), ht: a.getBoundingClientRect().height }));
    return { visible: getComputedStyle(n).display !== 'none' && r.bottom <= innerHeight + 1 && r.top < innerHeight, links };
  });
  const good = bar && bar.visible && bar.links.length === 3 && bar.links[0].h.startsWith('tel:+14186633333') && /m\.me\//.test(bar.links[1].h) && bar.links[2].h.startsWith('mailto:reception@') && bar.links.every(l => l.ht >= 44);
  if (!good) barPages.push(path || 'accueil');
}
ok('Cellulaire : barre Appeler / Rendez-vous / Courriel visible en bas de chaque page', barPages.length === 0, barPages.join(', '));
await mp.goto(BASE, { waitUntil: 'load' }); await mp.waitForTimeout(300);
await mp.tap('.burger'); await mp.waitForTimeout(500);
const barHidden = await mp.evaluate(() => getComputedStyle(document.querySelector('.mbar')).display === 'none');
ok('Cellulaire : la barre se cache quand le menu est ouvert', barHidden);
await mp.goto(BASE + 'contact/', { waitUntil: 'load' }); await mp.waitForTimeout(300);
const smallTaps = await mp.evaluate(() => [...document.querySelectorAll('main a.btn, main a.mini, main button.mini, main .btn')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height < 44; }).length);
ok('Cellulaire : boutons de la page Contact assez grands pour le doigt (44 px et plus)', smallTaps === 0, String(smallTaps));
await mp.goto(BASE + 'equipe/', { waitUntil: 'load' }); await mp.waitForTimeout(300);
const rows = await mp.evaluate(() => { const g = {}; document.querySelectorAll('.team-grid .ph').forEach(ph => { const r = ph.getBoundingClientRect(); if (!r.width) return; const k = Math.round(r.top + scrollY); (g[k] = g[k] || []).push(Math.round(r.height) + 'x' + Math.round(r.width)); }); return Object.values(g); });
const sameSize = rows.length > 0 && new Set(rows.flat()).size === 1 && rows.every(r => r.length <= 2);
ok('Cellulaire : portraits d’équipe 2 par rangée, tous du même format', sameSize, JSON.stringify(rows));
const dctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const dp = await dctx.newPage(); await dp.goto(BASE, { waitUntil: 'load' });
const deskBar = await dp.evaluate(() => getComputedStyle(document.querySelector('.mbar')).display);
ok('Ordinateur : la barre du cellulaire est cachée', deskBar === 'none', deskBar);

await b.close();
fs.writeFileSync('/tmp/test-results.json', JSON.stringify(results, null, 1));
for (const r of results) console.log((r.pass ? 'PASS ' : 'FAIL ') + r.name + (r.detail ? '  [' + r.detail + ']' : ''));
console.log(`\n${results.filter(r => r.pass).length}/${results.length} réussis`);
