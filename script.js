{
/* ============================================================
   VÍDEOS DO PORTFÓLIO
   Para adicionar um vídeo: coloque o MP4 já comprimido em videos/web/ e a
   capa (JPG) em videos/capas/, e acrescente uma linha aqui.
   Os .mov originais em videos/ ficam só no computador: não sobem para o site.
   - o: 'v' vertical | 'h' horizontal
   - cat: 'eventos' | 'marcas'
   - a, b: início e fim (em segundos) da prévia que roda na página
   ============================================================ */
const VIDEOS = [
  /* Casamento: o primeiro ('noiva') é o destaque grande da parte do casamento */
  { id:'casamento-b', file:'videos/web/casamento-b.mp4', t:'A noiva',            cat:'casamentos', o:'v', d:28.3,  a:0.5, b:6.5, feat:true },
  { id:'casamento-a', file:'videos/web/casamento-a.mp4', t:'Decoração e bolo',   cat:'casamentos', o:'v', d:24.1,  a:0.5, b:6.5 },
  { id:'casamento-c', file:'videos/web/casamento-c.mp4', t:'O filme do casamento', cat:'casamentos', o:'v', d:121.5, a:26,  b:32 },
  { id:'colacao', file:'videos/web/colacao.mp4', t:'Colação de grau',      cat:'eventos', o:'v', d:29.3, a:6,    b:12 },
  { id:'culto',   file:'videos/web/culto.mp4',   t:'Culto',                cat:'eventos', o:'v', d:37.2, a:17,   b:23 },
  { id:'inss-1',  file:'videos/web/inss-1.mp4',  t:'Impulsione a sua marca', cat:'marcas', o:'v', d:32.2, a:3.5,  b:9.5 },
  { id:'crm',     file:'videos/web/crm.mp4',     t:'Assinatura do CRM',    cat:'eventos', o:'v', d:8.5,  a:0,    b:8.4 },
  { id:'inss-2',  file:'videos/web/inss-2.mp4',  t:'Apresente o seu negócio', cat:'marcas',  o:'v', d:24.3, a:14.5, b:20.5 },
  { id:'video-6', file:'videos/web/video-6.mp4', t:'Aniversário',          cat:'eventos', o:'h', d:85,   a:3,    b:10,
    txt:'Registro dos principais momentos da comemoração, desde a decoração e o buffet até os parabéns e as interações durante a festa.' },
];
const CATS = { casamentos:'Casamento', eventos:'Eventos & momentos', marcas:'Corporativo' };
const SERVICOS = ['Pequenos eventos','Casamentos','Aniversários','Ensaios','Cultos','Corporativo'];

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const byId = Object.fromEntries(VIDEOS.map(v => [v.id, v]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tempo = s => { s = Math.round(s); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); };
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const toque = !matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Montagem das seções ---------- */
const capa = v => `videos/capas/${v.id}.jpg`;

const cardV = (v, extra='') => `
  <figure class="card v${extra}" data-open="${v.id}" data-cat="${v.cat}" data-cursor="Assistir" tabindex="0" role="button" aria-label="Assistir: ${esc(v.t)}" style="view-transition-name:c-${v.id}">
    <video class="pv" data-id="${v.id}" muted playsinline preload="none" poster="${capa(v)}"></video>
    <span class="tag">${esc(v.feat ? 'Destaque' : CATS[v.cat])}</span>
    <figcaption class="meta"><b>${esc(v.t)}</b><small>${tempo(v.d)}</small></figcaption>
  </figure>`;

/* Parte do casamento: a noiva grande, as outras duas ao lado */
const cas = VIDEOS.filter(v => v.cat === 'casamentos');
$('#wed').innerHTML = `
  <div class="wed-text"><h3>Casamento</h3><p>Da noiva ao último brinde: a preparação, a decoração e o filme completo do grande dia.</p></div>
  ${cas.map(v => cardV(v, v.feat ? ' feat' : ' small')).join('')}`;

$('#reels').innerHTML = VIDEOS.filter(v => v.o === 'v' && v.cat !== 'casamentos').map(v => cardV(v)).join('');

$('#wide').innerHTML = VIDEOS.filter(v => v.o === 'h').map(v => `
  <figure class="card h" data-open="${v.id}" data-cat="${v.cat}" data-cursor="Assistir" tabindex="0" role="button" aria-label="Assistir: ${esc(v.t)}" style="view-transition-name:c-${v.id}">
    <div class="frame"><video class="pv" data-id="${v.id}" muted playsinline preload="none" poster="${capa(v)}"></video></div>
    <figcaption class="side">
      <div><h3>${esc(v.t)}</h3><p>${esc(v.txt || CATS[v.cat])}</p></div>
      <span class="play"><i>▶</i>Assistir o filme completo · ${tempo(v.d)}</span>
    </figcaption>
  </figure>`).join('');

/* Bolinhas de destaque: [id do vídeo, nome que aparece] */
const DESTAQUES = [['colacao','Pequenos eventos'], ['casamento-b','Casamento'], ['video-6','Aniversário'], ['culto','Cultos']];
$('#stories').innerHTML = DESTAQUES.filter(([id]) => byId[id]).map(([id, nome]) => `
  <button class="story" type="button" data-open="${id}"><i><img src="${capa(byId[id])}" alt="" loading="lazy"></i><span>${esc(nome)}</span></button>`).join('');

$('#marquee').innerHTML = [...SERVICOS, ...SERVICOS].map(s => `<span>${esc(s)}</span>`).join('');

/* ---------- Prévias: só tocam quando aparecem na tela ---------- */
const previas = $$('video.pv');
for (const el of previas) {
  const v = byId[el.dataset.id];
  el.addEventListener('timeupdate', () => {
    if (el.currentTime >= v.b || el.currentTime < v.a - 0.6) el.currentTime = v.a;
  });
}
const tocar = el => {
  const v = byId[el.dataset.id];
  if (!el.src) { el.src = v.file + '#t=' + v.a; }
  el.play().catch(() => {});
};
const obsPrevia = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (reduz) { if (e.isIntersecting && !e.target.src) e.target.src = byId[e.target.dataset.id].file + '#t=' + byId[e.target.dataset.id].a; continue; }
    if (e.isIntersecting) tocar(e.target); else e.target.pause();
  }
}, { rootMargin: '150px 0px', threshold: 0.2 });
previas.forEach(el => obsPrevia.observe(el));

/* No celular, o vídeo mais centralizado ganha cor */
if (toque) {
  const obsCor = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle('on', e.isIntersecting);
  }, { rootMargin: '-35% 0px -35% 0px', threshold: 0 });
  $$('.card').forEach(c => obsCor.observe(c));
  const reels = $('#reels');
  const obsCarrossel = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle('on', e.intersectionRatio > 0.8);
  }, { root: reels, threshold: [0, 0.8, 1] });
  if (matchMedia('(max-width:720px)').matches) $$('#reels .card.v').forEach(c => obsCarrossel.observe(c));
}

/* ---------- Filtro com transição ---------- */
$$('.chip').forEach(b => b.addEventListener('click', () => {
  const f = b.dataset.f;
  const aplicar = () => {
    $$('.chip').forEach(c => { c.classList.toggle('on', c === b); c.setAttribute('aria-selected', c === b); });
    $$('.card').forEach(c => c.classList.toggle('hide', f !== 'todos' && c.dataset.cat !== f));
    $('#wed').classList.toggle('hide', f !== 'todos' && f !== 'casamentos');
  };
  if (document.startViewTransition && !reduz) document.startViewTransition(aplicar); else aplicar();
}));

/* ---------- Player em tela cheia ---------- */
const player = $('#player'), pv = $('#p-video'), cta = $('#p-cta');
let atual = -1, ultimoFoco = null;
const visiveis = () => VIDEOS.filter(v => !$(`.card[data-open="${v.id}"]`)?.classList.contains('hide'));
function abrir(id) {
  const v = byId[id]; if (!v) return;
  ultimoFoco = document.activeElement;
  atual = VIDEOS.indexOf(v);
  $('#p-title').textContent = v.t;
  $('#p-meta').textContent = CATS[v.cat] + ' · ' + tempo(v.d);
  cta.classList.remove('lit');
  previas.forEach(p => p.pause());
  pv.src = v.file; pv.currentTime = 0; pv.muted = false;
  player.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => player.classList.add('open'));
  pv.play().catch(() => {});
  $('#p-close').focus({ preventScroll: true });
}
function fechar() {
  player.classList.remove('open');
  pv.pause();
  setTimeout(() => { player.hidden = true; pv.removeAttribute('src'); pv.load(); }, 300);
  document.body.style.overflow = '';
  previas.forEach(p => { const r = p.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight && p.src && !reduz) p.play().catch(() => {}); });
  if (ultimoFoco) ultimoFoco.focus({ preventScroll: true });
}
function passo(n) {
  const lista = visiveis(); if (!lista.length) return;
  let i = lista.indexOf(VIDEOS[atual]); i = (i + n + lista.length) % lista.length;
  abrir(lista[i].id);
}
document.addEventListener('click', e => {
  const alvo = e.target.closest('[data-open]');
  if (alvo) { e.preventDefault(); abrir(alvo.dataset.open); }
});
document.addEventListener('keydown', e => {
  if (!player.hidden) {
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowRight') passo(1);
    if (e.key === 'ArrowLeft') passo(-1);
    return;
  }
  const alvo = e.target.closest?.('[data-open]');
  if (alvo && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrir(alvo.dataset.open); }
});
$('#p-close').addEventListener('click', fechar);
$('#p-next').addEventListener('click', () => passo(1));
$('#p-prev').addEventListener('click', () => passo(-1));
pv.addEventListener('ended', () => cta.classList.add('lit'));
pv.addEventListener('pause', () => { if (pv.currentTime > 3) cta.classList.add('lit'); });
/* Arrastar para baixo fecha o player no celular */
let y0 = null;
player.addEventListener('touchstart', e => { y0 = e.target.closest('video') ? null : e.touches[0].clientY; }, { passive: true });
player.addEventListener('touchend', e => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 90) fechar(); y0 = null; });

/* ---------- Frase que acende conforme a rolagem ---------- */
const frase = $('.reveal');
frase.innerHTML = frase.textContent.trim().split(/\s+/).map(w => `<span class="w">${esc(w)}</span> `).join('');
const palavras = $$('.w', frase);
function acender() {
  const r = frase.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
  const n = p * palavras.length;
  palavras.forEach((w, i) => { w.style.opacity = Math.max(0.16, Math.min(1, n - i + 1)); });
}
if (!reduz) { addEventListener('scroll', acender, { passive: true }); acender(); }

/* ---------- Menu muda de cor sobre as seções escuras ---------- */
const nav = $('#nav');
const escuras = $$('.work, .marquee, .contact, .foot');
function corMenu() {
  const y = 34;
  nav.classList.toggle('dark', escuras.some(s => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
}
addEventListener('scroll', corMenu, { passive: true }); corMenu();

/* ---------- Compartilhar ---------- */
const toast = $('#toast');
const avisar = t => { toast.textContent = t; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); };
$('#share').addEventListener('click', async () => {
  const dados = { title: 'Duda Bem | Videomaker mobile', text: 'Olha o trabalho da Duda Bem, videomaker mobile:', url: location.href.split('#')[0] };
  try {
    if (navigator.share) { await navigator.share(dados); return; }
    await navigator.clipboard.writeText(dados.url); avisar('Link copiado');
  } catch (err) { if (err && err.name !== 'AbortError') avisar('Copie o link na barra do navegador'); }
});

/* ---------- Só no computador: cursor e botões magnéticos ---------- */
if (!toque && !reduz) {
  const cur = $('#cursor'), txt = $('span', cur);
  let mx = -100, my = -100, cx = -100, cy = -100;
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    const alvo = e.target.closest('[data-cursor]');
    cur.classList.toggle('on', !!alvo && player.hidden);
    if (alvo) txt.textContent = alvo.dataset.cursor;
  });
  (function anda() { cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2; cur.style.translate = cx + 'px ' + cy + 'px'; requestAnimationFrame(anda); })();

  $$('.mag').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transition = 'transform .15s';
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener('pointerleave', () => {
      b.style.transition = 'transform .7s cubic-bezier(.3,1.8,.4,1)';
      b.style.transform = '';
    });
  });
}

/* ---------- Entrada ---------- */
requestAnimationFrame(() => document.body.classList.add('ready'));
}
