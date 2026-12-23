// Writes the static guide, About us and Contact pages (English, Hindi, Bengali), sitemap.xml and robots.txt.
// Run after editing guides-content.mjs or pages-content.mjs:  node tools/build-guides.mjs
// If the site moves to its own domain, change SITE here and the canonical link in index.html.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { guides, ui, checked } from './guides-content.mjs'
import { about, contact } from './pages-content.mjs'

const SITE = 'https://claimback-ten-lovat.vercel.app'
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const langs = ['en', 'hi', 'bn'], names = ['English', 'हिंदी', 'বাংলা'], prefix = ['', '/hi', '/bn']
// A slug that starts with / is a page of its own; any other is a guide.
const url = (l, slug) => slug?.startsWith('/') ? prefix[l] + slug + '/' : prefix[l] + '/guides/' + (slug ? slug + '/' : '')
const pick = (s, l) => { const parts = s.split('|'); if (parts.length !== 3) throw new Error('Needs three languages: ' + s.slice(0, 60)); return parts[l].trim() }
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const arrow = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>'
const logo = '<svg class="brandmark" viewBox="0 0 42 40" fill="none" aria-hidden="true"><path d="M31 5H19a15 15 0 0 0 0 30h8" stroke="currentColor" stroke-width="7.5"/><path d="M41 15H20a5 5 0 0 0 0 10h14v11" stroke="currentColor" stroke-width="7.5"/></svg>'
const scene = (art, cls = '') => `<div class="gScene ${cls}" aria-hidden="true"><img class="daylight" alt="" src="/img/${art}.webp"><img class="evening" alt="" src="/img/${art}-night.webp" loading="lazy"></div>`

function page({ l, slug, title, desc, body, art, jsonld, cta = true, script }) {
  const T = s => esc(pick(s, l)), home = `/?lang=${langs[l]}`
  return `<!doctype html>
<html lang="${langs[l]}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#131811"><meta name="description" content="${esc(desc)}">
<title>${esc(title)} | ClaimBack</title>
<link rel="canonical" href="${SITE}${url(l, slug)}">
${langs.map((code, i) => `<link rel="alternate" hreflang="${code}" href="${SITE}${url(i, slug)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}${url(0, slug)}">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url(l, slug)}"><meta property="og:image" content="${SITE}/img/family.webp">
<link rel="icon" href="/symbol.svg">
<link rel="manifest" href="/manifest${['', '-hi', '-bn'][l]}.webmanifest"><link rel="apple-touch-icon" href="/img/logo-180.png"><meta name="apple-mobile-web-app-title" content="ClaimBack">
<script src="/app.js"></script>
<script src="/theme.js"></script>
<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/theme.css"><link rel="stylesheet" href="/guides.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head><body class="guidePage">
${scene(art, 'gBackdrop')}
<div class="gTop"><a class="logo" href="${home}">${logo}ClaimBack</a><nav class="gLangs" aria-label="${T(ui.language)}">${names.map((n, i) => `<a href="${url(i, slug)}" lang="${langs[i]}" hreflang="${langs[i]}"${i === l ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav></div>
<main class="gMain">
${body}
${cta ? `<section class="gGlass gCta"><div><h2>${T(ui.ctaH)}</h2><p>${T(ui.ctaP)}</p></div><a class="gButton" href="${home}#start">${T(ui.start)} ${arrow}</a></section>` : ''}
</main>
<footer class="gFoot"><p>${T(ui.disc)}</p><a href="${home}">ClaimBack</a> · ${[[url(l), ui.label], [url(l, about.slug), about.label], [url(l, contact.slug), contact.label]].map(([href, name]) => `<a href="${href}">${T(name)}</a>`).join(' · ')}</footer>${script ? `\n<script src="${script}" defer></script>` : ''}
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script><script defer src="/_vercel/insights/script.js"></script>
</body></html>
`
}
const cards = (l, list) => `<div class="gCards">${list.map(g => `<a class="gCard" href="${url(l, g.slug)}">${scene(g.art)}<span>${esc(pick(g.short, l))}${arrow}</span></a>`).join('')}</div>`

function guideBody(g, l) {
  const T = s => esc(pick(s, l)), list = (tag, items) => items?.length ? `<${tag}>${items.map(x => `<li>${T(x)}</li>`).join('')}</${tag}>` : ''
  const section = s => `<section class="gGlass"><h2>${T(s.h)}</h2>${(s.p || []).map(x => `<p>${T(x)}</p>`).join('')}${list('ul', s.ul)}${list('ol', s.ol)}${s.after ? `<p>${T(s.after)}</p>` : ''}</section>`
  const table = g.table ? `<section class="gGlass gTable"><table><thead><tr>${g.table.head.map((h, i) => i ? `<th scope="col">${T(h)}</th>` : '<td></td>').join('')}</tr></thead><tbody>${g.table.rows.map(r => `<tr><th scope="row">${T(r[0])}</th>${r.slice(1).map((c, i) => `<td data-label="${T(g.table.head[i + 1])}">${T(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>` : ''
  return `<nav class="gCrumb"><a href="/?lang=${langs[l]}">${T(ui.home)}</a> / <a href="${url(l)}">${T(ui.label)}</a></nav>
<h1>${T(g.title)}</h1><p class="gIntro">${T(g.intro)}</p>
${table}${g.sections.map(section).join('\n')}${g.steps ? section(g.steps) : ''}
<p class="gSources">${T(ui.sources)} ${T(checked)}: ${g.sources.map(([name, href]) => `<a href="${href}" target="_blank" rel="noopener">${T(name)}</a>`).join(' · ')}</p>
<h2 class="gMore">${T(ui.more)}</h2>${cards(l, guides.filter(x => x !== g))}`
}

const crumb = (l, label) => `<nav class="gCrumb"><a href="/?lang=${langs[l]}">${esc(pick(ui.home, l))}</a> / ${esc(pick(label, l))}</nav>`
function aboutBody(l) {
  const T = s => esc(pick(s, l))
  return `${crumb(l, about.label)}
<h1>${pick(about.h1, l)}</h1><p class="gIntro">${T(about.intro)}</p>
${about.sections.map(s => `<section class="gGlass"><h2>${T(s.h)}</h2>${(s.p || []).map(x => `<p>${T(x)}</p>`).join('')}${s.ul ? `<ul>${s.ul.map(x => `<li>${T(x)}</li>`).join('')}</ul>` : ''}</section>`).join('\n')}`
}
function contactBody(l) {
  const c = contact, T = s => esc(pick(s, l))
  return `${crumb(l, c.label)}
<h1>${pick(c.h1, l)}</h1><p class="gIntro">${T(c.intro)}</p>
<form class="gGlass gForm" id="contact" method="post" action="/api/contact" novalidate data-empty="${T(c.empty)}" data-failed="${T(c.failed)}" data-sending="${T(c.sending)}">
<fieldset><legend>${T(c.topic)}</legend><div class="gTopics">${c.topics.map(([key, label], i) => `<label><input type="radio" name="topic" value="${key}"${i ? '' : ' checked'}><span>${T(label)}</span></label>`).join('')}</div></fieldset>
<label class="gLabel" for="message">${T(c.message)}</label><p class="gHint" id="messageHint">${T(c.hint)}</p>
<textarea id="message" name="message" rows="7" maxlength="2000" required aria-describedby="messageHint contactNote"></textarea>
<div class="gTrap" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
<p class="gNote" id="contactNote" role="alert"></p>
<button class="gButton" type="submit">${T(c.send)}</button><p class="gHint">${T(c.privacy)}</p></form>
<section class="gGlass" id="contactThanks" hidden><h2 tabindex="-1">${T(c.thanksH)}</h2><p>${T(c.thanksP)}</p></section>
<section class="gGlass"><h2>${T(c.urgentH)}</h2><p>${T(c.urgentP)}</p><p><a class="gLink" href="${url(l, 'health-claim-rejected')}">${T(c.urgentLink)}</a></p></section>`
}

const write = (file, text) => { const out = path.join(ROOT, file); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, text) }
const pages = []
for (let l = 0; l < 3; l++) {
  write(url(l).slice(1) + 'index.html', page({ l, slug: '', title: pick(ui.indexTitle, l), desc: pick(ui.indexIntro, l), art: 'walk', body: `<p class="gKicker">${esc(pick(ui.label, l))}</p><h1>${pick(ui.indexH1, l)}</h1><p class="gIntro">${esc(pick(ui.indexIntro, l))}</p>${cards(l, guides)}` }))
  for (const g of guides) {
    write(url(l, g.slug).slice(1) + 'index.html', page({ l, slug: g.slug, title: pick(g.title, l), desc: pick(g.desc, l), art: g.art, body: guideBody(g, l),
      jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: pick(g.title, l), description: pick(g.desc, l), inLanguage: langs[l], dateModified: '2026-12-20', mainEntityOfPage: SITE + url(l, g.slug), publisher: { '@type': 'Organization', name: 'ClaimBack', url: SITE } } }))
  }
}
for (let l = 0; l < 3; l++) {
  write(url(l, about.slug).slice(1) + 'index.html', page({ l, slug: about.slug, title: pick(about.title, l), desc: pick(about.desc, l), art: about.art, body: aboutBody(l) }))
  write(url(l, contact.slug).slice(1) + 'index.html', page({ l, slug: contact.slug, title: pick(contact.title, l), desc: pick(contact.desc, l), art: contact.art, body: contactBody(l), cta: false, script: '/contact.js' }))
}
for (const slug of ['', ...guides.map(g => g.slug), about.slug, contact.slug]) for (let l = 0; l < 3; l++) pages.push({ l, slug })
const alternates = slug => langs.map((c, i) => `<xhtml:link rel="alternate" hreflang="${c}" href="${SITE}${url(i, slug)}"/>`).join('')
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n<url><loc>${SITE}/</loc></url>\n${pages.map(p => `<url><loc>${SITE}${url(p.l, p.slug)}</loc>${alternates(p.slug)}</url>`).join('\n')}\n</urlset>\n`)
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(pages.length + ' pages written')
