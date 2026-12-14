'use strict';

/* ============================================================
   Álbum V + A · Temporada 3
   Todo se guarda en este móvil (localStorage). Sin servidor.
   ============================================================ */

const TOTAL = 34;
const SOBRES_META = 24;

const TIERS = {
  easy:    { label: 'Fácil',      dia: 1, stars: 1 },
  med:     { label: 'Media',      dia: 2, stars: 2 },
  hard:    { label: 'Difícil',    dia: 3, stars: 3 },
  special: { label: 'Especial',   dia: 4, stars: 0 },
  castigo: { label: 'Castigo',    dia: 3, stars: 3 },
  legend:  { label: 'Legendaria', dia: 5, stars: 5 },
};

const CARDS = [
  { n: 1,  t: 'Piedra, papel o tijera', d: 'Gana un mejor de 3 contra mí.', tier: 'easy', type: 'Suerte', e: '✊' },
  { n: 2,  t: 'Pili Pili', d: 'Gana una partida al Pili Pili.', tier: 'med', type: 'Mente', e: '🎲' },
  { n: 3,  t: 'Chinchón', d: 'Gana una partida al chinchón.', tier: 'hard', type: 'Mente', e: '🃏' },
  { n: 4,  t: '4 en raya', d: 'Gana al 4 en raya, mejor de 5.', tier: 'med', type: 'Mente', e: '🔴' },
  { n: 5,  t: 'Hundir la flota', d: 'Gana a hundir la flota, mejor de 5.', tier: 'med', type: 'Mente', e: '🚢' },
  { n: 6,  t: 'Cara o cruz', d: 'Acierta cara o cruz 5 veces seguidas.', tier: 'hard', type: 'Suerte', e: '🪙' },
  { n: 7,  t: 'Aviones de papel', d: 'Concurso de aviones de papel.', tier: 'easy', type: 'Suerte', e: '✈️' },
  { n: 8,  t: 'Adivina mi dibujo', d: 'Adivina qué es el dibujo que he hecho.', tier: 'med', type: 'Mente', e: '🎨' },
  { n: 9,  t: 'El laberinto', d: 'Completa mi laberinto en 30 segundos.', tier: 'hard', type: 'Mente', e: '🌀' },
  { n: 10, t: 'Retrato a ciegas', d: 'Dibújame con los ojos cerrados.', tier: 'easy', type: 'Amor', e: '🙈' },
  { n: 11, t: 'Poema de 4 versos', d: 'Escribe un poema de 4 versos sobre nosotros.', tier: 'med', type: 'Amor', e: '📝' },
  { n: 12, t: 'Nuestro eslogan', d: 'Inventa un eslogan para nuestra relación.', tier: 'easy', type: 'Mente', e: '📣' },
  { n: 13, t: 'Nuestra banda sonora', d: 'Elige 5 canciones que te recuerden a nosotros.', tier: 'easy', type: 'Amor', e: '🎶' },
  { n: 14, t: '¿Caro o barato?', d: 'Adivina si 3 alimentos son caros o baratos.', tier: 'easy', type: 'Mente', e: '🛒' },
  { n: 15, t: 'Primer viaje', d: 'Dime en 15 segundos cuál fue nuestro primer viaje solos.', tier: 'med', type: 'Mente', e: '🧳' },
  { n: 16, t: 'Sentadilla', d: 'Haz una sentadilla conmigo encima.', tier: 'med', type: 'Fuerza', e: '🏋️' },
  { n: 17, t: 'Abrazo', d: 'Abrazo de 30 segundos.', tier: 'easy', type: 'Amor', e: '🤗' },
  { n: 18, t: 'Toby ladra', d: 'Haz ladrar a Toby en menos de 1 minuto mientras juegas con él.', tier: 'hard', type: 'Suerte', e: '🐶' },
  { n: 19, t: 'Paseo con Toby', d: 'Pasear a Toby y hacernos una foto con él.', tier: 'easy', type: 'Amor', e: '🦮' },
  { n: 20, t: 'Receta a ciegas', d: 'Hacer una receta: uno no ve y el otro le va guiando.', tier: 'hard', type: 'Mente', e: '👩‍🍳' },
  { n: 21, t: 'Batido Sorpresa', d: 'Inventar un batido juntos.', tier: 'easy', type: 'Amor', e: '🥤' },
  { n: 22, t: 'Merienda y peli', d: 'Hacer una merienda-cena y ver la peli que elijas.', tier: 'med', type: 'Amor', e: '🍿' },
  { n: 23, t: 'Atardecer', d: 'Ver un atardecer juntos.', tier: 'easy', type: 'Amor', e: '🌅' },
  { n: 24, t: 'Sitio nuevo', d: 'Elige un sitio nuevo al que ir juntos.', tier: 'med', type: 'Amor', e: '📍' },
  { n: 25, t: 'Masaje', d: 'Hazme un masaje.', tier: 'easy', type: 'Amor', e: '💆' },
  { n: 26, t: 'Momento feliz', d: 'Cuéntame tu momento más feliz conmigo.', tier: 'easy', type: 'Amor', e: '😊' },
  { n: 27, t: 'Nuestra foto', d: 'Elige tu foto favorita nuestra y dime por qué.', tier: 'easy', type: 'Amor', e: '📸' },
  { n: 28, t: 'Chimenea del amor', d: 'Encender la chimenea y tirar un papel del amor.', tier: 'hard', type: 'Amor', e: '🔥' },
  { n: 29, t: 'Comodín', d: 'Te libras de un reto.', tier: 'special', type: 'Especial', e: '🃏' },
  { n: 30, t: 'Carta inversa', d: 'El reto lo hago yo. Castigo para mí.', tier: 'castigo', type: 'Castigo', e: '🔄' },
  { n: 31, t: 'Carta doble', d: 'Ganas 2 sobres si superas el próximo reto.', tier: 'special', type: 'Especial', e: '✌️' },
  { n: 32, t: 'Segunda oportunidad', d: 'Repite un reto que hayas fallado.', tier: 'special', type: 'Especial', e: '🔁' },
  { n: 33, t: 'Carta ayudante', d: 'Hago yo el reto contigo.', tier: 'special', type: 'Especial', e: '🤝' },
  { n: 34, t: 'Doble robo', d: 'Roba 2 cartas y elige una.', tier: 'special', type: 'Especial', e: '🎴' },
];
const LEGEND = { n: 'legend', t: '¡Colección completa!', d: 'Has superado los retos y conseguido los 24 sobres. ¡Feliz 3er aniversario!', tier: 'legend', type: 'Legendaria', e: '🏆' };
const CARD = Object.fromEntries(CARDS.map(c => [c.n, c]));
// Dibujos a mano de cada carta (la 30 aún no tiene: usa el emoji)
const NO_DRAW = new Set();
const LIGHT_DRAW = new Set([30]); // dibujo en blanco sobre carta oscura
const drawSrc = c => (NO_DRAW.has(c.n) ? null : `dibujos/${c.n === 'legend' ? 'legend' : pad(c.n)}.png`);
const artHTML = (c, cls = 'c-draw') => { const src = drawSrc(c); return src ? `<img class="${cls}${LIGHT_DRAW.has(c.n) ? ' light' : ''}" src="${src}" alt="" draggable="false">` : `<span class="c-emoji">${c.e}</span>`; };

/* Solo los retos 01–28 dan sobre de Stitch. Las especiales y la inversa, no. */
const daSobre = n => typeof n === 'number' && n <= 28;

/* ---------------- Estado (en el móvil) ---------------- */
const KEY = 'va-album-t3';
let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.cards) return s;
  } catch (e) { /* estado nuevo */ }
  return { v: 1, cards: {}, legendAt: null };
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('No queda espacio en el móvil para más fotos'); throw e; }
}
function st(n) { return S.cards[n] || { status: 'none', fails: 0 }; }
function setSt(n, patch) { S.cards[n] = Object.assign({ status: 'none', fails: 0 }, S.cards[n], patch); }

function sobres() {
  let s = 0;
  for (const c of CARDS) {
    const x = st(c.n);
    if (x.status === 'done' && daSobre(c.n)) s += x.double ? 2 : 1;
  }
  return s;
}
const legendUnlocked = () => sobres() >= SOBRES_META;
const doubleAvailable = () => st(31).status === 'done' && !CARDS.some(c => st(c.n).double);
const doneCount = () => CARDS.filter(c => st(c.n).status === 'done').length;

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

/* ---------------- Utilidades ---------------- */
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const fmt = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------------- Plantillas ---------------- */
function starsTxt(tier) {
  const k = TIERS[tier].stars;
  if (tier === 'legend') return '★★★★★';
  return '★'.repeat(k) + '☆'.repeat(3 - k);
}

function cardHTML(c, opts = {}) {
  const T = TIERS[c.tier];
  const num = c.n === 'legend' ? 'FINAL' : `${pad(c.n)}/${TOTAL}`;
  const done = opts.done;
  const foot = c.tier === 'special'
    ? `<span></span><span>Tipo: ${c.type}</span>`
    : `<span>Dificultad ${starsTxt(c.tier)}</span><span>Tipo: ${c.type}</span>`;
  const bar = c.tier === 'legend'
    ? `<div class="c-bar"><span class="c-bartxt">${SOBRES_META}/${SOBRES_META} sobres conseguidos</span></div>`
    : `<div class="c-bar"><span class="c-check ${done ? 'on' : ''}">${done ? '✓' : ''}</span></div>`;
  const holo = (done && (c.tier === 'hard' || c.tier === 'special' || c.tier === 'legend' || c.tier === 'castigo')) ? ' holo' : '';
  return `<div class="card-wrap"><div class="card t-${c.tier}${holo}">
    <div class="c-head"><span class="c-title">${esc(c.t)}</span><span class="c-num">${num}</span></div>
    <div class="c-dia">${c.tier === 'legend' ? '<span class="c-leg">LEGENDARIA</span>' : '<span></span>'}<span>${'◆'.repeat(T.dia)}</span></div>
    <div class="c-img">${done && typeof c.n === 'number' && st(c.n).photo ? `<img class="c-photo" src="${st(c.n).photo}" alt="">` : artHTML(c)}</div>
    <div class="c-desc">${esc(c.d)}</div>
    <div class="c-foot">${foot}</div>
    ${bar}
  </div></div>`;
}

function reversoHTML(extra = '') {
  return `<div class="reverso"><div class="rv-frame">
    <div class="rv-circle"><span>V + A</span></div>
    <div class="rv-t">TEMPORADA 3</div>
    <div class="rv-d">16/12/23</div>
    ${extra}
  </div></div>`;
}

function introCardHTML() {
  const s = sobres();
  return `<div class="card-wrap"><div class="card t-intro">
    <div class="i-kicker">CARTA DE INICIO</div>
    <div class="i-title">Cómo se juega</div>
    <ol class="i-steps">
      <li><b>1</b>Roba una carta del mazo sin mirar.</li>
      <li><b>2</b>Haz el reto que te pida la carta.</li>
      <li><b>3</b>¿Lo superas? Pega el cromo y abre un sobre de Stitch.</li>
      <li class="x"><b>✕</b>¿Fallas? La carta vuelve al mazo y lo intentas otro día.</li>
    </ol>
    <div class="i-sub">El color marca la dificultad</div>
    <div class="i-colors">
      <span><i class="dot easy"></i>Gris: fácil</span><span><i class="dot med"></i>Azul: media</span>
      <span><i class="dot hard"></i>Rosa: difícil</span><span><i class="dot special"></i>Dorado: especial</span>
    </div>
    <div class="i-note">Las especiales te ayudan. ¡Ojo con la carta inversa!</div>
    <div class="i-bar"><span>${Math.min(s, SOBRES_META)} / ${SOBRES_META} sobres</span><i style="width:${Math.min(100, s / SOBRES_META * 100)}%"></i></div>
  </div></div>`;
}

function pageFrame(inner, opts) {
  const { tier = 'intro', kicker = '', big = '', label = '', foot = '' } = opts;
  return `<div class="pg t-${tier}">
    <div class="pg-blob"></div><div class="pg-blob b2"></div>
    <div class="pg-ghost">${big}</div>
    <div class="pg-head">
      <div class="pg-kick">${kicker}</div>
      <div class="pg-chip">${label}</div>
    </div>
    ${inner}
    <div class="pg-foot">${foot}</div>
  </div>`;
}

const flagHTML = '<span class="flag"><i></i><i></i><i></i></span>';

function pageHTML(key) {
  if (key === 'cover') {
    return `<div class="pg pg-cover">${reversoHTML('<div class="rv-album">ÁLBUM DE CROMOS</div>')}</div>`;
  }
  if (key === 'back') {
    return `<div class="pg pg-cover">${reversoHTML('<div class="rv-album">¡FELIZ 3er ANIVERSARIO!</div>')}</div>`;
  }
  if (key === 'intro') {
    return pageFrame(`<div class="slot filled" data-open="intro">${introCardHTML()}</div>`,
      { tier: 'intro', kicker: 'WE ARE<b>V + A</b>', big: '3', label: '34 RETOS', foot: `${flagHTML}<span>TEMPORADA 3 · 16/12/23</span>` });
  }
  if (key === 'legend') {
    const unlocked = legendUnlocked();
    const s = sobres();
    const inner = unlocked
      ? `<div class="slot filled" data-open="legend">${cardHTML(LEGEND, { done: true })}</div>`
      : `<div class="slot empty locked" data-open="legend">
           <div class="lock">🔒</div>
           <div class="sl-title">Carta legendaria</div>
           <div class="sl-sub">Consigue los ${SOBRES_META} sobres para desbloquearla</div>
           <div class="mini-bar"><i style="width:${Math.min(100, s / SOBRES_META * 100)}%"></i></div>
           <div class="sl-sub"><b>${Math.min(s, SOBRES_META)}/${SOBRES_META}</b></div>
         </div>`;
    const foot = unlocked && S.legendAt ? `<span class="memo">Desbloqueada el ${fmt(S.legendAt)} 💜</span>` : '';
    return pageFrame(inner, { tier: 'legend', kicker: 'CROMO<b>FINAL</b>', big: '★', label: 'LEGENDARIA', foot });
  }
  const c = CARD[key];
  const x = st(c.n);
  let inner;
  if (x.status === 'done') {
    inner = `<div class="slot filled" data-open="${c.n}" data-slot="${c.n}">${cardHTML(c, { done: true })}</div>`;
  } else {
    inner = `<div class="slot empty${x.fails ? ' failed' : ''}" data-open="${c.n}" data-slot="${c.n}">
      <div class="sl-num">${pad(c.n)}</div>
      <div class="sl-title">${esc(c.t)}</div>
      <div class="sl-sub">Toca para ver el reto</div>
      ${x.fails ? `<div class="stamp">FALLADO${x.fails > 1 ? ' ×' + x.fails : ''}</div>` : ''}
    </div>`;
  }
  const foot = x.status === 'done'
    ? `<span class="memo">${fmt(x.date)}${x.note ? ' · “' + esc(x.note) + '”' : ''}</span>`
    : '';
  return pageFrame(inner, { tier: c.tier, kicker: `RETO<b>Nº ${pad(c.n)}</b>`, big: pad(c.n), label: TIERS[c.tier].label.toUpperCase(), foot });
}

/* ---------------- Libro y paso de página ---------------- */
const PAGES = ['cover', 'intro', ...CARDS.map(c => c.n), 'legend', 'back'];
const LEAVES = PAGES.length / 2;
const pageOf = key => PAGES.indexOf(key);

const book = $('#book');
let leaves = [];
let cur = 0;          // hojas ya pasadas
let W = 200;          // ancho de una página en px
let busy = false;

function buildBook() {
  book.innerHTML = '<div class="book-shadow"></div>';
  leaves = [];
  for (let i = 0; i < LEAVES; i++) {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.innerHTML = `<div class="face front" data-page="${2 * i}"></div><div class="face back" data-page="${2 * i + 1}"></div>`;
    book.appendChild(leaf);
    leaves.push(leaf);
  }
  renderPages();
  layout();
}

function renderPages() {
  for (let p = 0; p < PAGES.length; p++) {
    const f = book.querySelector(`.face[data-page="${p}"]`);
    f.innerHTML = pageHTML(PAGES[p]) + '<div class="cast"></div><div class="shade"></div>';
  }
  updateHUD();
}

const offsetFor = c => (c === 0 ? -W / 2 : c === LEAVES ? W / 2 : 0);

// Para que el giro vaya fluido (sobre todo en iPhone) solo tocamos el
// transform de la hoja y la opacidad de su sombra en cada fotograma, y solo
// cambiamos algo del estilo cuando de verdad cambia.
function setRot(leaf, deg) {
  if (leaf._rot === deg) return;
  leaf._rot = deg;
  // Cada hoja lleva su propia perspectiva y se dibuja plana: así Safari
  // respeta el orden de las hojas (z-index) y no hay hojas "peleándose"
  // por verse, que es lo que hacía parpadear la página en iPhone.
  leaf.style.transform = `perspective(${Math.round(W * 7)}px) rotateY(${deg}deg)`;
  const sh = Math.sin(-deg * Math.PI / 180) * 0.45;
  if (!leaf._shades || !leaf._shades[0].isConnected) leaf._shades = leaf.querySelectorAll('.shade');
  for (const s of leaf._shades) s.style.opacity = sh.toFixed(3);
  // Sombra que la hoja proyecta sobre las páginas de debajo: crece al
  // levantarla y se desvanece al posarla, sin aparecer de golpe.
  const cast = (Math.sin(-deg * Math.PI / 180) * 0.5).toFixed(3);
  const i = leaves.indexOf(leaf);
  const under = [leaves[i + 1] && leaves[i + 1].querySelector('.face.front .cast'),
                 leaves[i - 1] && leaves[i - 1].querySelector('.face.back .cast')];
  for (const c of under) if (c) c.style.opacity = cast;
  // Safari en iPhone no siempre oculta la cara de atrás al girar en 3D
  // (se veía la página anterior en espejo). Lo decidimos nosotros:
  // pasada la mitad del giro se ve la cara de atrás; si no, la de delante.
  const past = deg < -90;
  if (leaf._past !== past) { leaf._past = past; leaf.classList.toggle('past', past); }
}

function setStyle(el, prop, val) {
  const k = '_' + prop;
  if (el[k] !== val) { el[k] = val; el.style[prop] = val; }
}

let bookOff = null;
function setOff(px) { if (bookOff === px) return; bookOff = px; book.style.transform = `translateX(${px}px)`; }

// Hojas que se dejan pintadas: las visibles y una de margen a cada lado,
// para que al empezar a girar la página de debajo ya esté lista (sin parpadeo).
const nearby = (i, c) => i >= c - 3 && i <= c + 2;

// Sombra del libro: una sola, debajo de todo, que se estira con transición
// al abrir o cerrar el álbum (antes cada página tenía la suya y saltaban).
function shadowFor(c) {
  const bs = book.firstElementChild;
  bs.classList.toggle('closed-front', c === 0);
  bs.classList.toggle('closed-back', c === LEAVES);
}

function layout() {
  leaves.forEach((leaf, i) => {
    setRot(leaf, i < cur ? -180 : 0);
    setStyle(leaf, 'zIndex', String(i < cur ? i + 1 : LEAVES - i + 1));
    setStyle(leaf, 'visibility', nearby(i, cur) ? 'visible' : 'hidden');
  });
  setOff(offsetFor(cur));
  shadowFor(cur);
  updateLabel();
}

function prepare(i) {
  for (let k = i - 3; k <= i + 3; k++) if (leaves[k]) setStyle(leaves[k], 'visibility', 'visible');
  setStyle(leaves[i], 'zIndex', String(LEAVES + 10));
}

function animateTo(i, toRot, newCur) {
  // Animación fotograma a fotograma, para cambiar de cara justo a mitad del giro
  return new Promise(res => {
    busy = true;
    const leaf = leaves[i];
    const r0 = leaf._rot ?? (i < cur ? -180 : 0), o0 = bookOff, o1 = offsetFor(newCur);
    const dur = Math.max(220, 560 * Math.abs(toRot - r0) / 180);
    shadowFor(newCur);
    if (newCur !== cur) SFX.flip();
    const t0 = performance.now();
    const ease = t => 1 - Math.pow(1 - t, 3);
    const step = now => {
      const t = Math.min(1, (now - t0) / dur), k = ease(t);
      setRot(leaf, r0 + (toRot - r0) * k);
      setOff(o0 + (o1 - o0) * k);
      if (t < 1) return requestAnimationFrame(step);
      cur = newCur;
      layout();
      busy = false;
      res();
    };
    requestAnimationFrame(step);
  });
}

function flip(dir) {
  if (busy) return Promise.resolve();
  if (dir > 0 && cur < LEAVES) { prepare(cur); void leaves[cur].offsetWidth; return animateTo(cur, -180, cur + 1); }
  if (dir < 0 && cur > 0) { prepare(cur - 1); void leaves[cur - 1].offsetWidth; return animateTo(cur - 1, 0, cur - 1); }
  return Promise.resolve();
}

async function goToPage(p) {
  const target = p % 2 === 0 ? p / 2 : (p + 1) / 2;
  if (target === cur) return;
  if (Math.abs(target - cur) === 1) return flip(target > cur ? 1 : -1);
  busy = true;
  book.style.transition = 'opacity .25s';
  book.style.opacity = 0;
  await wait(260);
  cur = target;
  layout();
  book.style.opacity = 1;
  await wait(260);
  book.style.transition = '';
  busy = false;
}

/* Arrastre con el dedo */
let drag = null;
let suppressClick = false;

book.addEventListener('pointerdown', e => {
  if (busy || e.button > 0) return;
  drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, started: false, lx: e.clientX, lt: performance.now(), v: 0 };
});

book.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
  if (!drag.started) {
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
    const dir = dx < 0 ? 1 : -1;
    if ((dir > 0 && cur >= LEAVES) || (dir < 0 && cur <= 0)) { drag = null; return; }
    drag.started = true;
    drag.dir = dir;
    drag.i = dir > 0 ? cur : cur - 1;
    drag.to = dir > 0 ? cur + 1 : cur - 1;
    prepare(drag.i);
    try { book.setPointerCapture(e.pointerId); } catch (_) {}
  }
  const now = performance.now();
  drag.v = (e.clientX - drag.lx) / Math.max(1, now - drag.lt);
  drag.lx = e.clientX; drag.lt = now;

  const edge = (drag.dir > 0 ? 2 * W : 0) + dx;
  const cos = Math.max(-1, Math.min(1, (edge - W) / W));
  const rot = -Math.acos(cos) * 180 / Math.PI;
  drag.rot = rot;
  setRot(leaves[drag.i], rot);
  const prog = drag.dir > 0 ? -rot / 180 : 1 + rot / 180;
  const off = offsetFor(cur) + (offsetFor(drag.to) - offsetFor(cur)) * prog;
  setOff(off);
});

function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag;
  drag = null;
  if (!d.started) return;
  suppressClick = true;
  setTimeout(() => (suppressClick = false), 50);
  let complete;
  if (d.dir > 0) complete = d.v < -0.45 || (d.rot < -90 && d.v < 0.45);
  else complete = d.v > 0.45 || (d.rot > -90 && d.v > -0.45);
  if (complete) animateTo(d.i, d.dir > 0 ? -180 : 0, d.to);
  else animateTo(d.i, d.dir > 0 ? 0 : -180, cur);
}
book.addEventListener('pointerup', endDrag);
book.addEventListener('pointercancel', endDrag);

book.addEventListener('click', e => {
  e.stopPropagation();
  if (suppressClick || busy) return;
  // No nos fiamos del elemento que el navegador cree tocado: en 3D (sobre todo
  // en iPhone) puede devolver la cara de detrás de la hoja. Decidimos la página
  // por la posición del dedo: mitad izquierda o derecha del libro abierto.
  const r = book.getBoundingClientRect();
  const left = e.clientX < r.left + r.width / 2;
  const p = left ? 2 * cur - 1 : 2 * cur;
  if (p < 0 || p >= PAGES.length) return;
  const s = book.querySelector(`.face[data-page="${p}"] [data-open]`);
  if (!s) return;
  const sr = s.getBoundingClientRect();
  if (e.clientX < sr.left || e.clientX > sr.right || e.clientY < sr.top || e.clientY > sr.bottom) return;
  const k = s.dataset.open;
  if (k === 'intro') return;
  openCard(k === 'legend' ? 'legend' : +k);
}, true);

$('#prev').addEventListener('click', () => flip(-1));
$('#next').addEventListener('click', () => flip(1));
document.addEventListener('keydown', e => {
  if (!$('#modal').hidden) { if (e.key === 'Escape') closeModal(); return; }
  if (e.key === 'ArrowRight') flip(1);
  if (e.key === 'ArrowLeft') flip(-1);
});

function updateLabel() {
  let txt;
  if (cur === 0) txt = 'TEMPORADA 3';
  else if (cur === LEAVES) txt = '¡FELIZ ANIVERSARIO!';
  else {
    const name = k => (k === 'intro' ? 'INICIO' : k === 'legend' ? 'FINAL' : k === 'back' ? '' : pad(k));
    txt = `${name(PAGES[2 * cur - 1])} · ${name(PAGES[2 * cur])}`;
  }
  $('#pageLabel').textContent = txt;
  $('#prev').disabled = cur === 0;
  $('#next').disabled = cur === LEAVES;
}

function updateHUD() {
  const s = sobres();
  $('#sobCount').textContent = Math.min(s, SOBRES_META);
  $('#sobBar').style.width = Math.min(100, s / SOBRES_META * 100) + '%';
}

function size() {
  const stage = $('#stage');
  const sw = stage.clientWidth - 12, sh = stage.clientHeight - 10;
  const R = 1.42;
  W = Math.max(120, Math.floor(Math.min(sw / 2, sh / R)));
  document.documentElement.style.setProperty('--W', W + 'px');
  document.documentElement.style.setProperty('--H', Math.round(W * R) + 'px');
  layout();
}
window.addEventListener('resize', () => { if (!busy) size(); });

/* ---------------- Modal ---------------- */
const modal = $('#modal'), mbox = $('#modalBox');
function openModal(html, cls = '') {
  mbox.className = 'modal-box ' + cls;
  mbox.innerHTML = `<button class="m-close" aria-label="Cerrar">✕</button>` + html;
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('show'));
  mbox.querySelector('.m-close').onclick = closeModal;
}
function closeModal() {
  if (holoStop) holoStop();
  modal.classList.remove('show');
  setTimeout(() => { modal.hidden = true; mbox.innerHTML = ''; }, 200);
}
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

function statusHTML(n) {
  const x = st(n);
  if (x.status === 'done') {
    const meta = [x.fails ? `Al ${x.fails + 1}º intento` : '', x.double ? 'Carta doble · +1 sobre' : ''].filter(Boolean).join(' · ');
    return `<div class="m-memo">
      <span class="tape"></span>
      <div class="memo-top"><span class="memo-stamp">✓ Pegado</span><span class="memo-date">${fmt(x.date)}</span></div>
      ${x.note ? `<p class="memo-note">“${esc(x.note)}”</p>` : '<p class="memo-note empty">Sin recuerdo todavía</p>'}
      ${meta ? `<div class="memo-meta">${meta}</div>` : ''}
    </div>`;
  }
  if (x.fails) return `<div class="m-chip bad">✕ Fallado ${x.fails} ${x.fails === 1 ? 'vez' : 'veces'} · ha vuelto al mazo</div>`;
  return '';
}

function actionsHTML(n) {
  const c = CARD[n], x = st(n);
  const special = c.tier === 'special';
  if (x.status === 'done') {
    return `<div class="m-acts">
      <button class="act act-edit" data-act="edit"><span class="act-ico">✎</span><span class="act-txt"><b>Editar recuerdo</b></span></button>
    </div>
    <button class="link-btn" data-act="undo">Despegar cromo</button>`;
  }
  return `<div class="m-acts">
    <button class="act act-win" data-act="win"><span class="act-ico">✓</span>
      <span class="act-txt"><b>${special ? 'Usar carta' : 'Superado'}</b></span>
      <span class="act-shine"></span></button>
    ${special ? '' : `<button class="act act-fail" data-act="fail"><span class="act-ico">✕</span>
      <span class="act-txt"><b>Fallado</b></span></button>`}
  </div>`;
}

function bindActions(root, n) {
  root.querySelectorAll('[data-act]').forEach(b => {
    b.onclick = () => {
      const a = b.dataset.act;
      if (a === 'win' || a === 'edit') showForm(n);
      if (a === 'fail') markFail(n);
      if (a === 'undo') undo(n);
    };
  });
}

function openCard(n) {
  if (n === 'legend') return openLegend();
  const c = CARD[n];
  const x = st(n);
  const done = x.status === 'done';
  openModal(`<div class="m-card ${done ? '' : (st(c.n).fails ? 'gray failed' : 'gray')}">${cardHTML(c, { done })}</div>
    <div class="m-info">${statusHTML(n)}${actionsHTML(n)}</div>`);
  bindActions(mbox, n);
  if (done) holoCard(mbox.querySelector('.m-card'));
}

/* ---------------- Carta holográfica que se inclina con el dedo ---------------- */
let holoStop = null;
function holoCard(box) {
  if (holoStop) holoStop();
  const card = box.querySelector('.card');
  card.insertAdjacentHTML('beforeend', '<div class="foil"></div><div class="glare"></div>');
  box.classList.add('tilt');
  let mx = 50, my = 50, tx = 50, ty = 50, touching = false, raf = 0, t0 = performance.now();
  const set = () => {
    const rx = (my - 50) / 50 * -16, ry = (mx - 50) / 50 * 18;
    box.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    box.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    box.style.setProperty('--mx', mx.toFixed(1));
    box.style.setProperty('--my', my.toFixed(1));
    box.style.setProperty('--d', (Math.hypot(mx - 50, my - 50) / 70).toFixed(3));
  };
  const loop = now => {
    if (!touching) {
      // Balanceo suave para que se vean los reflejos sin tocar
      const t = (now - t0) / 1000;
      tx = 50 + Math.sin(t * 1.1) * 28;
      ty = 50 + Math.cos(t * 0.8) * 18;
    }
    mx += (tx - mx) * 0.18;
    my += (ty - my) * 0.18;
    set();
    raf = requestAnimationFrame(loop);
  };
  const point = e => {
    const r = box.getBoundingClientRect();
    tx = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
    ty = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
  };
  box.addEventListener('pointerdown', e => { touching = true; point(e); try { box.setPointerCapture(e.pointerId); } catch (_) {} });
  box.addEventListener('pointermove', e => { if (touching || e.pointerType === 'mouse') { touching = true; point(e); } });
  const release = () => { touching = false; t0 = performance.now(); };
  box.addEventListener('pointerup', release);
  box.addEventListener('pointercancel', release);
  box.addEventListener('pointerleave', release);
  raf = requestAnimationFrame(loop);
  holoStop = () => { cancelAnimationFrame(raf); holoStop = null; };
}

function openLegend() {
  if (legendUnlocked()) {
    openModal(`<div class="m-card">${cardHTML(LEGEND, { done: true })}</div>
      <div class="m-info"><div class="m-chip legend">💜 ${S.legendAt ? 'Desbloqueada el ' + fmt(S.legendAt) : '¡Desbloqueada!'}</div></div>`);
    holoCard(mbox.querySelector('.m-card'));
  } else {
    const s = sobres();
    openModal(`<div class="m-locked"><div class="lock">🔒</div><h3>Carta legendaria</h3>
      <p>Se desbloquea al conseguir los ${SOBRES_META} sobres de Stitch.</p>
      <div class="mini-bar big"><i style="width:${Math.min(100, s / SOBRES_META * 100)}%"></i></div>
      <p><b>${s}/${SOBRES_META}</b> · te faltan ${SOBRES_META - s}</p></div>`);
  }
}

function showForm(n) {
  const c = CARD[n], x = st(n);
  const editing = x.status === 'done';
  const canDouble = !editing && daSobre(n) && doubleAvailable();
  const info = mbox.querySelector('.m-info');
  info.innerHTML = `<form class="m-form" autocomplete="off">
      <span class="tape"></span>
      <h4>${editing ? 'Editar recuerdo' : '¿Cómo fue?'}</h4>
      <label class="f-row"><span>Fecha</span><input type="date" name="date" value="${x.date || today()}" max="${today()}" required></label>
      <label class="f-note"><span>Recuerdo <small>(opcional)</small></span>
        <textarea name="note" maxlength="140" rows="3" placeholder="¿Qué pasó? ¿Quién ganó?">${esc(x.note || '')}</textarea></label>
      <div class="f-photo">
        <span>Foto <small>(opcional)</small></span>
        <label class="ph-pick"><input type="file" accept="image/*" name="photoFile" hidden>
          <span class="ph-prev">${x.photo ? `<img src="${x.photo}" alt="">` : '📷'}</span><b>${x.photo ? 'Cambiar foto' : 'Añadir foto'}</b></label>
        ${x.photo ? '<button type="button" class="link-btn dark" data-rmphoto>Quitar foto</button>' : ''}
      </div>
      ${canDouble ? '<label class="chk"><input type="checkbox" name="double"><span>Usar la <b>Carta doble</b>: +1 sobre extra</span></label>' : ''}
      <div class="m-acts">
        <button class="act act-win" type="submit"><span class="act-ico">✓</span>
          <span class="act-txt"><b>${editing ? 'Guardar' : 'Pegar cromo'}</b></span>
          <span class="act-shine"></span></button>
      </div>
    </form>`;
  const f = info.querySelector('form');
  let photo = x.photo || null;
  const prev = f.querySelector('.ph-prev'), pickTxt = f.querySelector('.ph-pick b');
  f.photoFile.onchange = async () => {
    const file = f.photoFile.files[0]; if (!file) return;
    pickTxt.textContent = 'Cargando…';
    try { photo = await shrinkPhoto(file); prev.innerHTML = `<img src="${photo}" alt="">`; pickTxt.textContent = 'Cambiar foto'; }
    catch (_) { pickTxt.textContent = 'No se pudo cargar'; }
  };
  const rm = f.querySelector('[data-rmphoto]');
  if (rm) rm.onclick = () => { photo = null; prev.textContent = '📷'; pickTxt.textContent = 'Añadir foto'; rm.remove(); };
  f.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(f);
    const before = sobres();
    const wasLocked = !legendUnlocked();
    const patch = { status: 'done', date: fd.get('date') || today(), note: String(fd.get('note') || '').trim(), photo };
    if (canDouble) patch.double = !!fd.get('double');
    setSt(n, patch);
    save();
    closeModal();
    if (editing) { renderPages(); toast('Recuerdo guardado'); return; }
    SFX.win();
    stick(n, sobres() - before, wasLocked && legendUnlocked());
  };
}

function markFail(n) {
  SFX.fail(); buzz([60, 50, 60]);
  setSt(n, { status: 'failed', fails: st(n).fails + 1 });
  save();
  closeModal();
  renderPages();
  goToPage(pageOf(n)).then(() => {
    const el = book.querySelector(`[data-slot="${n}"]`);
    if (el) { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 700); }
  });
  toast('La carta vuelve al mazo. ¡Otro día será! 💪');
  refreshCollection();
}

// Confirmación propia (sin el aviso del navegador)
function askConfirm(title, text, ok) {
  return new Promise(res => {
    const ov = document.createElement('div'); ov.className = 'ask-ov';
    ov.innerHTML = `<div class="ask-box"><h3>${title}</h3><p>${text}</p>
      <div class="ask-btns"><button class="ask-no">Cancelar</button><button class="ask-yes">${ok}</button></div></div>`;
    const done = v => { ov.classList.add('out'); setTimeout(() => ov.remove(), 180); res(v); };
    ov.querySelector('.ask-no').onclick = () => done(false);
    ov.querySelector('.ask-yes').onclick = () => done(true);
    ov.addEventListener('click', e => { if (e.target === ov) done(false); });
    document.body.appendChild(ov);
  });
}

async function undo(n) {
  if (!await askConfirm('¿Despegar este cromo?', 'Se borrarán la fecha, el recuerdo y la foto.', 'Despegar')) return;
  const x = st(n);
  S.cards[n] = { status: x.fails ? 'failed' : 'none', fails: x.fails || 0 };
  if (!legendUnlocked()) S.legendAt = null;
  save();
  closeModal();
  renderPages();
  refreshCollection();
}

async function stick(n, gained, unlockedNow) {
  closeCollection();
  renderPages();
  // El contador enseña lo que había antes y sube al abrir el sobre
  if (gained > 0) hudShow(sobres() - gained);
  await goToPage(pageOf(n));
  const el = book.querySelector(`[data-slot="${n}"]`);
  if (el) {
    el.classList.add('stick');
    const r = el.getBoundingClientRect();
    setTimeout(() => {
      SFX.stick(); buzz(40);
      burst(r.left + r.width / 2, r.top + r.height / 2, CARD[n].tier === 'special' ? 90 : 60);
    }, 380);
    setTimeout(() => el.classList.remove('stick'), 1200);
  }
  if (gained > 0) {
    await wait(1300);
    await openPacks(gained, sobres() - gained);
    hudShow(sobres());
  } else {
    toast('¡Cromo pegado! ✨');
  }
  if (unlockedNow) {
    S.legendAt = today();
    save();
    renderPages();
    await wait(600);
    await goToPage(pageOf('legend'));
    const lg = book.querySelector('[data-open="legend"]');
    if (lg) lg.classList.add('stick');
    SFX.legend(); buzz([90, 60, 90, 60, 250]);
    celebrate();
    await wait(1600);
    await showWrapped();
    openLegend();
  }
}

/* ---------------- Sobres de Stitch: animación de abrir ---------------- */
function hudShow(v) {
  $('#sobCount').textContent = Math.min(v, SOBRES_META);
  $('#sobBar').style.width = Math.min(100, v / SOBRES_META * 100) + '%';
}

function openPacks(count, from) {
  return new Promise(res => {
    const ov = document.createElement('div');
    ov.className = 'pack-ov';
    ov.innerHTML = `<div class="pack-stage">${Array.from({ length: count }, (_, k) => `
        <div class="pack" style="--k:${k - (count - 1) / 2}">
          <div class="pack-top"></div>
          <div class="pack-body">
            <div class="pack-shine"></div>
            <div class="pack-logo">V + A</div>
            <div class="pack-name">SOBRE</div>
            <div class="pack-sub">de Stitch · Temporada 3</div>
          </div>
          <div class="pack-plus">+1</div>
        </div>`).join('')}</div>
      <p class="pack-hint">Toca el sobre para abrirlo</p>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('show'));
    const packs = [...ov.querySelectorAll('.pack')];
    let opened = 0, shown = from;
    ov.addEventListener('click', () => {
      const p = packs[opened];
      if (!p) return;
      opened++;
      p.classList.add('open');
      SFX.tear(); buzz(25);
      setTimeout(() => {
        const r = p.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height * 0.35, 55);
        SFX.coin();
        shown++;
        hudShow(shown);
        $('#sobres').classList.add('pop');
        setTimeout(() => $('#sobres').classList.remove('pop'), 900);
      }, 380);
      if (opened === packs.length) {
        setTimeout(() => {
          ov.querySelector('.pack-hint').textContent =
            `+${count} ${count > 1 ? 'sobres' : 'sobre'} de Stitch · ${Math.min(from + count, SOBRES_META)}/${SOBRES_META}`;
        }, 400);
        setTimeout(() => {
          ov.classList.remove('show');
          setTimeout(() => { ov.remove(); res(); }, 320);
        }, 1900);
      }
    });
  });
}

/* ---------------- Sonidos (hechos con el propio navegador) y vibración ---------------- */
const SND_KEY = 'va-sound';
let soundOn = localStorage.getItem(SND_KEY) !== 'off';
let actx = null;
function audio() {
  if (!soundOn) return null;
  if (!actx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    actx = new C();
  }
  if (actx.state !== 'running') actx.resume().catch(() => {});
  return actx;
}
// iPhone: que suene aunque el móvil esté en modo silencio (iOS 17+)
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {}
// iPhone solo deja sonar si el audio se "despierta" dentro de un toque terminado
// (touchend/click, no al apoyar el dedo) y reproduciendo algo en ese momento.
let unlocked = false;
function unlockAudio() {
  if (unlocked || !soundOn) return;
  const a = audio(); if (!a) return;
  const b = a.createBuffer(1, 1, 22050), src = a.createBufferSource();
  src.buffer = b; src.connect(a.destination); src.start(0);
  if (a.state === 'running') unlocked = true;
  else a.resume().then(() => { unlocked = a.state === 'running'; });
}
['touchend', 'click', 'pointerup', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, { capture: true, passive: true }));
document.addEventListener('visibilitychange', () => { if (!document.hidden && actx && actx.state !== 'running') { unlocked = false; } });

function noiseSrc(a, dur) {
  const b = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource();
  s.buffer = b;
  return s;
}
function tone(a, freq, t, dur, type = 'sine', vol = 0.14, toFreq) {
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (toFreq) o.frequency.exponentialRampToValueAtTime(toFreq, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.03);
}
function noiseHit(a, t, dur, type, f0, f1, vol, q = 0.9) {
  const s = noiseSrc(a, dur), f = a.createBiquadFilter(), g = a.createGain();
  f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.2);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(a.destination);
  s.start(t); s.stop(t + dur + 0.02);
}
const SFX = {
  flip() { const a = audio(); if (!a) return; noiseHit(a, a.currentTime, 0.4, 'bandpass', 600, 3600, 0.5, 0.6); noiseHit(a, a.currentTime + 0.05, 0.25, 'highpass', 3000, 5000, 0.12); },
  stick() {
    const a = audio(); if (!a) return; const t = a.currentTime;
    noiseHit(a, t, 0.06, 'highpass', 2500, 1800, 0.25);
    tone(a, 520, t + 0.01, 0.16, 'sine', 0.18, 170);
  },
  tear() {
    const a = audio(); if (!a) return; const t = a.currentTime;
    for (let k = 0; k < 5; k++) noiseHit(a, t + k * 0.055, 0.09, 'highpass', 1800 + k * 400, 3000, 0.16, 0.6);
  },
  // "¡Superado!": arpegio alegre ascendente
  win() {
    const a = audio(); if (!a) return; const t = a.currentTime;
    [523, 659, 784].forEach((f, k) => tone(a, f, t + k * 0.09, 0.22, 'triangle', 0.16));
    tone(a, 1047, t + 0.27, 0.5, 'triangle', 0.18); tone(a, 1319, t + 0.27, 0.5, 'sine', 0.08);
  },
  // "Fallado": el típico "meec meec" de error, dos notas graves que bajan
  fail() {
    const a = audio(); if (!a) return; const t = a.currentTime;
    tone(a, 220, t, 0.22, 'square', 0.09, 196);
    tone(a, 165, t + 0.25, 0.45, 'square', 0.09, 130);
  },
  coin() { const a = audio(); if (!a) return; const t = a.currentTime; tone(a, 988, t, 0.14, 'triangle', 0.13); tone(a, 1319, t + 0.09, 0.3, 'triangle', 0.13); },
  legend() {
    const a = audio(); if (!a) return; const t = a.currentTime;
    [523, 659, 784, 1047, 1319].forEach((f, k) => tone(a, f, t + k * 0.11, 0.55, 'triangle', 0.12));
  },
};
function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (_) {} }

function paintSoundBtn() {
  const b = $('#btnSound');
  b.classList.toggle('muted', !soundOn);
  b.setAttribute('aria-label', soundOn ? 'Silenciar' : 'Activar sonido');
}
$('#btnSound').addEventListener('click', () => {
  soundOn = !soundOn;
  localStorage.setItem(SND_KEY, soundOn ? 'on' : 'off');
  paintSoundBtn();
  if (soundOn) SFX.coin();
});
paintSoundBtn();

/* ---------------- Bienvenida (solo la primera vez) ---------------- */
const WELCOME_KEY = 'va-welcome';
function showWelcome() {
  if (localStorage.getItem(WELCOME_KEY)) return;
  const w = document.createElement('div');
  w.className = 'welcome';
  w.innerHTML = `<div class="w-box">
      <div class="rv-circle w-circle"><span>V + A</span></div>
      <h1>¡Bienvenida!</h1>
      <p class="w-t">TEMPORADA 3</p>
      <p>Este es vuestro álbum de cromos. Cada reto que superéis es un cromo para pegar.</p>
      <ul><li><b>34</b> retos</li><li><b>24</b> sobres</li><li><b>1</b> carta legendaria</li></ul>
      <button class="btn gold" id="wGo">Abrir el álbum</button>
    </div>`;
  document.body.appendChild(w);
  requestAnimationFrame(() => w.classList.add('show'));
  w.querySelector('#wGo').onclick = () => {
    localStorage.setItem(WELCOME_KEY, '1');
    audio();
    w.classList.remove('show');
    setTimeout(() => { w.remove(); flip(1); }, 450);
  };
}

/* ---------------- Colección ---------------- */
const panel = $('#collection');
$('#btnGrid').addEventListener('click', openCollection);
$('#colClose').addEventListener('click', closeCollection);

function openCollection() { refreshCollection(); panel.hidden = false; requestAnimationFrame(() => panel.classList.add('show')); }
function closeCollection() { panel.classList.remove('show'); setTimeout(() => (panel.hidden = true), 250); }

function refreshCollection() {
  const s = sobres();
  const fails = CARDS.reduce((a, c) => a + (st(c.n).fails || 0), 0);
  $('#colStats').innerHTML = `
    <div><b>${doneCount()}</b><span>de ${TOTAL} cromos</span></div>
    <div><b>${Math.min(s, SOBRES_META)}</b><span>de ${SOBRES_META} sobres</span></div>
    <div><b>${fails}</b><span>fallos</span></div>`;
  $('#btnWrapped').hidden = !legendUnlocked();
  const items = CARDS.map(c => {
    const x = st(c.n);
    if (x.status === 'done') return `<button class="ci" data-n="${c.n}">${cardHTML(c, { done: true })}</button>`;
    return `<button class="ci" data-n="${c.n}"><div class="ghost-card t-${c.tier}${x.fails ? ' failed' : ''}">
      <b>${pad(c.n)}</b><span>${esc(c.t)}</span>${x.fails ? `<i class="fdot">✕${x.fails}</i>` : ''}</div></button>`;
  });
  items.push(legendUnlocked()
    ? `<button class="ci" data-n="legend">${cardHTML(LEGEND, { done: true })}</button>`
    : `<button class="ci" data-n="legend"><div class="ghost-card t-legend"><b>🔒</b><span>Legendaria</span></div></button>`);
  const g = $('#colGrid');
  g.innerHTML = items.join('');
  g.querySelectorAll('.ci').forEach(b => (b.onclick = () => goToCard(b.dataset.n === 'legend' ? 'legend' : +b.dataset.n)));
  renderDiary();
}

/* Desde la colección: cierra, va a la página del reto en el álbum y lo abre */
async function goToCard(key) {
  closeCollection();
  await wait(280);
  await goToPage(pageOf(key));
  openCard(key);
}

/* Pestañas Cromos / Diario */
document.querySelectorAll('.tabs [data-tab]').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('.tabs [data-tab]').forEach(x => x.classList.toggle('on', x === b));
    const diary = b.dataset.tab === 'diario';
    $('#colCromos').hidden = diary;
    $('#colDiary').hidden = !diary;
  };
});

/* Diario de la temporada: los recuerdos en orden de fecha */
const longDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
function renderDiary() {
  const done = CARDS.filter(c => st(c.n).status === 'done')
    .map(c => ({ c, x: st(c.n) }))
    .sort((a, b) => (a.x.date || '').localeCompare(b.x.date || '') || a.c.n - b.c.n);
  const box = $('#colDiary');
  if (!done.length) {
    box.innerHTML = '<div class="d-empty"><div>📖</div><p>Aún no hay recuerdos.<br>Cuando peguéis el primer cromo, empezará aquí el diario de la Temporada 3.</p></div>';
    return;
  }
  const groups = [];
  for (const it of done) {
    const g = groups[groups.length - 1];
    if (g && g.date === it.x.date) g.items.push(it); else groups.push({ date: it.x.date, items: [it] });
  }
  const first = done[0].x.date, last = done[done.length - 1].x.date;
  let html = `<div class="d-head"><h3>Diario de la Temporada 3</h3>
    <p>${done.length} ${done.length === 1 ? 'recuerdo' : 'recuerdos'} · del ${fmt(first)} al ${fmt(last)}</p></div><ol class="d-list">`;
  for (const g of groups) {
    html += `<li class="d-day"><div class="d-date">${longDate(g.date)}</div>`;
    for (const { c, x } of g.items) {
      html += `<button class="d-item t-${c.tier}" data-n="${c.n}">
        <span class="d-emoji">${artHTML(c, 'd-draw')}</span>
        <span class="d-body"><b>${pad(c.n)} · ${esc(c.t)}</b>
          ${x.note ? `<span class="d-note">“${esc(x.note)}”</span>` : ''}
          ${x.fails ? `<small>al ${x.fails + 1}º intento${x.double ? ' · carta doble' : ''}</small>` : (x.double ? '<small>carta doble</small>' : '')}
        </span></button>`;
    }
    html += '</li>';
  }
  if (legendUnlocked() && S.legendAt) {
    html += `<li class="d-day"><div class="d-date">${longDate(S.legendAt)}</div>
      <button class="d-item t-legend" data-n="legend"><span class="d-emoji">🏆</span>
      <span class="d-body"><b>¡Colección completa!</b><span class="d-note">Carta legendaria desbloqueada</span></span></button></li>`;
  }
  html += '</ol>';
  box.innerHTML = html;
  box.querySelectorAll('.d-item').forEach(b => (b.onclick = () => goToCard(b.dataset.n === 'legend' ? 'legend' : +b.dataset.n)));
}

/* Copia de seguridad (por si el móvil borra los datos) */
$('#btnExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `album-va-copia-${today()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$('#btnImport').addEventListener('click', () => $('#fileImport').click());
$('#fileImport').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || typeof data.cards !== 'object') throw new Error('formato');
    if (!await askConfirm('¿Restaurar la copia?', 'Se sustituirá el álbum actual por esta copia.', 'Restaurar')) { e.target.value = ''; return; }
    S = data; save(); renderPages(); refreshCollection(); toast('Copia restaurada');
  } catch (_) { toast('Ese archivo no es una copia del álbum'); }
  e.target.value = '';
});
$('#btnReset').addEventListener('click', async () => {
  if (!await askConfirm('¿Vaciar el álbum?', 'Se perderán todos los cromos pegados.', 'Vaciar')) return;
  S = { v: 1, cards: {}, legendAt: null }; save(); renderPages(); refreshCollection(); toast('Álbum vaciado');
});


/* ---------------- Toast ---------------- */
let toastT;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------------- Confeti ---------------- */
const fx = $('#fx'), ctx = fx.getContext('2d');
let parts = [], fxRun = false;
const COLORS = ['#fbbf24', '#f9a8d4', '#93c5fd', '#ffffff', '#a78bfa', '#3b6fd8'];
function resizeFx() { const d = devicePixelRatio || 1; fx.width = innerWidth * d; fx.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
window.addEventListener('resize', resizeFx);
function burst(x, y, n = 60) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 7;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 3 + Math.random() * 4, c: COLORS[i % COLORS.length], rot: Math.random() * 6, vr: (Math.random() - .5) * .4, life: 90 + Math.random() * 40, star: Math.random() < .3 });
  }
  if (!fxRun) { fxRun = true; requestAnimationFrame(tick); }
}
function celebrate() {
  for (let k = 0; k < 6; k++) setTimeout(() => burst(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.2 + Math.random() * 0.4), 80), k * 280);
}
function tick() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.life > 0);
  for (const p of parts) {
    p.vy += 0.22; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, p.life / 30); ctx.fillStyle = p.c;
    if (p.star) { ctx.font = `${p.r * 4}px sans-serif`; ctx.fillText('◆', -p.r, p.r); }
    else ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
    ctx.restore();
  }
  if (parts.length) requestAnimationFrame(tick); else { fxRun = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

/* ---------------- Arranque ---------------- */
buildBook();
size();
resizeFx();
showWelcome();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => layout());

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {}));
}


/* ---------------- Foto del cromo: se reduce para que quepa en el móvil ---------------- */
function shrinkPhoto(file, max = 640) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      res(cv.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); };
    img.src = url;
  });
}

/* ---------------- Brillo de los cromos al inclinar el móvil ---------------- */
window.addEventListener('deviceorientation', e => {
  if (e.gamma == null) return;
  const x = Math.max(-30, Math.min(30, e.gamma)) / 30, y = Math.max(-30, Math.min(30, (e.beta || 0) - 40)) / 30;
  document.documentElement.style.setProperty('--tiltx', (50 + x * 50).toFixed(1) + '%');
  document.documentElement.style.setProperty('--tilty', (50 + y * 50).toFixed(1) + '%');
  document.documentElement.classList.add('has-tilt');
});

/* ---------------- Elegir página desde la píldora de abajo ---------------- */
$('#pageLabel').addEventListener('click', () => {
  const item = (key, big, small, cls = '') => {
    const p = pageOf(key), here = (p % 2 === 0 ? p / 2 : (p + 1) / 2) === cur;
    return `<button class="pp ${cls}${here ? ' here' : ''}" data-p="${p}"><b>${big}</b>${small ? `<small>${small}</small>` : ''}</button>`;
  };
  const cards = CARDS.map(c => item(c.n, pad(c.n), '', `t-${c.tier}${st(c.n).status === 'done' ? ' done' : ''}`)).join('');
  openModal(`<div class="pp-box"><h3>Ir a la página</h3>
    <div class="pp-grid">${item('cover', 'Portada', '', 'wide')}${item('intro', 'Inicio', '', 'wide')}${cards}${item('legend', '🏆', 'Final', 'wide')}</div></div>`);
  mbox.querySelectorAll('.pp').forEach(b => (b.onclick = () => { closeModal(); goToPage(+b.dataset.p); }));
});

/* ---------------- Guardar el álbum como imagen ---------------- */
function tierColors(tier) {
  const el = document.createElement('div');
  el.className = 'card t-' + tier; el.style.cssText = 'position:absolute;visibility:hidden';
  document.body.appendChild(el);
  const cs = getComputedStyle(el);
  const r = { bd: cs.getPropertyValue('--c-bd').trim() || '#3b6fd8', bg: cs.backgroundColor, tx: cs.getPropertyValue('--c-tx').trim() || '#1e3a8a' };
  el.remove();
  return r;
}
const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
async function albumImage() {
  const cols = 5, tw = 200, th = 270, gap = 16, pad0 = 40, head = 190;
  const list = [...CARDS, LEGEND];
  const rows = Math.ceil(list.length / cols);
  const W = pad0 * 2 + cols * tw + (cols - 1) * gap, H = head + rows * (th + gap) + 90;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const bgr = g.createLinearGradient(0, 0, 0, H); bgr.addColorStop(0, '#1e3a8a'); bgr.addColorStop(1, '#0f1d4d');
  g.fillStyle = bgr; g.fillRect(0, 0, W, H);
  g.textAlign = 'center'; g.fillStyle = '#fbbf24';
  g.font = '64px "Lilita One", sans-serif'; g.fillText('V + A · TEMPORADA 3', W / 2, 90);
  g.fillStyle = '#fff'; g.font = '800 30px Nunito, sans-serif';
  g.fillText(`${doneCount()} de ${TOTAL} cromos · ${Math.min(sobres(), SOBRES_META)} de ${SOBRES_META} sobres`, W / 2, 140);
  const colors = {};
  for (let i = 0; i < list.length; i++) {
    const c = list[i], x = pad0 + (i % cols) * (tw + gap), y = head + Math.floor(i / cols) * (th + gap);
    const done = c.n === 'legend' ? legendUnlocked() : st(c.n).status === 'done';
    if (!done) {
      g.fillStyle = 'rgba(255,255,255,.08)'; rrect(g, x, y, tw, th, 16); g.fill();
      g.setLineDash([10, 8]); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; rrect(g, x + 2, y + 2, tw - 4, th - 4, 15); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(255,255,255,.5)'; g.font = '64px "Bebas Neue", sans-serif';
      g.fillText(c.n === 'legend' ? '🔒' : pad(c.n), x + tw / 2, y + th / 2 + 22);
      continue;
    }
    const col = colors[c.tier] || (colors[c.tier] = tierColors(c.tier));
    g.fillStyle = col.bg; rrect(g, x, y, tw, th, 16); g.fill();
    g.strokeStyle = col.bd; g.lineWidth = 8; rrect(g, x + 4, y + 4, tw - 8, th - 8, 13); g.stroke();
    g.fillStyle = col.tx; g.textAlign = 'left'; g.font = '34px "Bebas Neue", sans-serif';
    g.fillText(c.n === 'legend' ? 'FINAL' : pad(c.n), x + 16, y + 42); g.textAlign = 'center';
    const ph = typeof c.n === 'number' && st(c.n).photo ? await loadImg(st(c.n).photo) : null;
    const dr = !ph && drawSrc(c) ? await loadImg(drawSrc(c)) : null;
    const ix = x + 16, iy = y + 54, iw = tw - 32, ih = 140;
    if (ph) {
      g.save(); rrect(g, ix, iy, iw, ih, 10); g.clip();
      const k = Math.max(iw / ph.width, ih / ph.height);
      g.drawImage(ph, ix + (iw - ph.width * k) / 2, iy + (ih - ph.height * k) / 2, ph.width * k, ph.height * k);
      g.restore();
    } else {
      g.fillStyle = 'rgba(255,255,255,.5)'; rrect(g, ix, iy, iw, ih, 10); g.fill();
      if (dr) { const k = Math.min((iw - 16) / dr.width, (ih - 16) / dr.height); g.drawImage(dr, x + tw / 2 - dr.width * k / 2, iy + ih / 2 - dr.height * k / 2, dr.width * k, dr.height * k); }
      else { g.font = '78px sans-serif'; g.fillText(c.e, x + tw / 2, iy + ih / 2 + 27); }
    }
    g.fillStyle = col.tx; g.font = '22px "Lilita One", sans-serif';
    const words = c.t.split(' '); let line = '', ly = y + 222;
    for (const w of words) { if (g.measureText(line + w).width > tw - 24 && line) { g.fillText(line.trim(), x + tw / 2, ly); line = ''; ly += 25; } line += w + ' '; }
    g.fillText(line.trim(), x + tw / 2, ly);
  }
  g.fillStyle = 'rgba(255,255,255,.6)'; g.font = '800 24px Nunito, sans-serif';
  g.fillText('16/12/23 · ' + fmt(today()), W / 2, H - 36);
  return new Promise(r => cv.toBlob(r, 'image/png'));
}
// Guardar en la galería: el iPhone solo deja compartir justo tras un toque, así que primero
// se crea la imagen y se enseña; el botón "Guardar en la galería" ya la tiene lista.
$('#btnImage').addEventListener('click', async () => {
  const b = $('#btnImage'); b.disabled = true; b.textContent = 'Creando imagen…';
  try {
    await document.fonts.ready;
    const blob = await albumImage();
    showSaveImage(new File([blob], 'album-temporada-3.png', { type: 'image/png' }));
  } finally { b.disabled = false; b.textContent = 'Guardar álbum como imagen'; }
});
function showSaveImage(file) {
  const url = URL.createObjectURL(file);
  const ov = document.createElement('div'); ov.className = 'save-ov';
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  ov.innerHTML = `<button class="save-x" aria-label="Cerrar">✕</button>
    <img src="${url}" alt="Álbum">
    <button class="act act-win save-go"><span class="act-ico">⬇</span><span class="act-txt"><b>Guardar álbum</b></span></button>`;
  const close = () => { ov.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  ov.querySelector('.save-x').onclick = close;
  ov.querySelector('.save-go').onclick = () => {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      // En el menú que sale: «Guardar imagen» (iPhone) o «Guardar en Galería/Fotos» (Android)
      navigator.share({ files: [file] }).then(() => { toast('¡Guardada!'); close(); }).catch(() => {});
    } else {
      const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
      toast('Imagen descargada');
    }
  };
  document.body.appendChild(ov);
}

/* ---------------- Resumen de la temporada ---------------- */
function wrappedSlides() {
  const done = CARDS.filter(c => st(c.n).status === 'done').map(c => ({ c, x: st(c.n) }))
    .sort((a, b) => (a.x.date || '').localeCompare(b.x.date || '') || a.c.n - b.c.n);
  const days = d => Math.round((new Date(d + 'T12:00') - new Date(done[0].x.date + 'T12:00')) / 864e5) + 1;
  const end = S.legendAt || today();
  const fails = CARDS.reduce((a, c) => a + (st(c.n).fails || 0), 0);
  const hardest = [...done].sort((a, b) => (b.x.fails || 0) - (a.x.fails || 0))[0];
  const best = [...done].filter(d => d.x.note).sort((a, b) => b.x.note.length - a.x.note.length)[0];
  const first = done[0], last = done[done.length - 1];
  const s = [];
  s.push({ cls: 'w-a', html: '<small>Temporada 3</small><h2>Vuestro resumen</h2><p>Toca para seguir</p>' });
  if (first) s.push({ cls: 'w-b', html: `<small>Habéis tardado</small><div class="w-big">${days(end)}</div><h2>${days(end) === 1 ? 'día' : 'días'}</h2><p>del ${fmt(first.x.date)} al ${fmt(end)}</p>` });
  s.push({ cls: 'w-c', html: `<small>Cromos pegados</small><div class="w-big">${done.length}</div><h2>de ${TOTAL}</h2><p>${fails ? `y ${fails} ${fails === 1 ? 'fallo' : 'fallos'} por el camino` : '¡sin fallar ni uno!'}</p>` });
  if (first) s.push({ cls: 'w-d', html: `<small>El primer cromo</small><div class="w-emo">${artHTML(first.c, 'w-draw')}</div><h2>${esc(first.c.t)}</h2><p>${fmt(first.x.date)}</p>` });
  if (hardest && hardest.x.fails) s.push({ cls: 'w-e', html: `<small>El que más os costó</small><div class="w-emo">${artHTML(hardest.c, 'w-draw')}</div><h2>${esc(hardest.c.t)}</h2><p>${hardest.x.fails + 1} intentos</p>` });
  if (best) s.push({ cls: 'w-f', html: `<small>El recuerdo más largo</small><p class="w-note">“${esc(best.x.note)}”</p><p>${esc(best.c.t)} · ${fmt(best.x.date)}</p>` });
  if (last && last !== first) s.push({ cls: 'w-d', html: `<small>El último cromo</small><div class="w-emo">${artHTML(last.c, 'w-draw')}</div><h2>${esc(last.c.t)}</h2><p>${fmt(last.x.date)}</p>` });
  s.push({ cls: 'w-a', html: '<div class="rv-circle w-circle"><span>V + A</span></div><h2>¡Feliz 3er aniversario!</h2><p>A por la Temporada 4 💜</p>', end: true });
  return s;
}
function showWrapped() {
  return new Promise(res => {
    const slides = wrappedSlides();
    const w = document.createElement('div');
    w.className = 'wrapped';
    w.innerHTML = `<div class="w-bars">${slides.map(() => '<i><b></b></i>').join('')}</div>
      <button class="w-x" aria-label="Cerrar">✕</button><div class="w-slide"></div>`;
    document.body.appendChild(w);
    let i = -1, timer = 0;
    const bars = [...w.querySelectorAll('.w-bars b')];
    const close = () => { clearTimeout(timer); w.classList.remove('show'); setTimeout(() => { w.remove(); res(); }, 350); };
    const go = k => {
      if (k < 0) k = 0;
      if (k >= slides.length) return close();
      i = k;
      bars.forEach((b, j) => { b.style.transition = 'none'; b.style.width = j < i ? '100%' : '0%'; });
      requestAnimationFrame(() => requestAnimationFrame(() => { bars[i].style.transition = 'width 6s linear'; bars[i].style.width = '100%'; }));
      const sl = w.querySelector('.w-slide');
      sl.className = 'w-slide ' + slides[i].cls;
      w.classList.toggle('light', slides[i].cls === 'w-f');
      sl.innerHTML = slides[i].html + (slides[i].end ? '<button class="btn gold w-done">Ver la carta legendaria</button>' : '');
      const btn = sl.querySelector('.w-done'); if (btn) btn.onclick = e => { e.stopPropagation(); close(); };
      SFX.coin();
      clearTimeout(timer);
      if (!slides[i].end) timer = setTimeout(() => go(i + 1), 6000);
    };
    w.querySelector('.w-x').onclick = e => { e.stopPropagation(); close(); };
    w.addEventListener('click', e => { const r = w.getBoundingClientRect(); const back = e.clientX < r.width * 0.3; if (!back && slides[i].end) return; go(back ? i - 1 : i + 1); });
    requestAnimationFrame(() => w.classList.add('show'));
    go(0);
  });
}
$('#btnWrapped').addEventListener('click', () => { closeCollection(); showWrapped(); });
