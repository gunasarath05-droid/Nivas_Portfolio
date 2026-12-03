// js/bridge.js
// Runs inside the city <iframe> of the Next.js portfolio. The page talks to the city with postMessage:
//   parent -> city: { type: 'explore' } | { type: 'folio' }
//   city -> parent: { type: 'city-progress', value } | { type: 'city-ready' } | { type: 'city-request-folio' }
// body.folio-open = backdrop mode: aerial drone camera, no HUD, no keys, no sound.

const embedded = window.parent !== window;
const post = (msg) => { if (embedded) window.parent.postMessage(msg, window.location.origin); };

if (!embedded) document.body.classList.remove('folio-open'); // opened on its own: just the city
else document.body.classList.add('folio-open');

function withCity(fn) {
  if (window.city) fn(window.city);
  else window.addEventListener('city-api', () => fn(window.city), { once: true });
}

function explore() {
  document.body.classList.remove('folio-open');
  withCity((c) => {
    c.selectCamera('chase', false);
    if (c.audio.enabled) c.audio.unlock();
  });
  window.focus();
}

function backdrop() {
  document.body.classList.add('folio-open');
  withCity((c) => {
    c.closePopovers();
    c.selectCamera('drone', false);
    c.audio.suspend();
  });
}

window.addEventListener('message', (e) => {
  if (e.origin !== window.location.origin || !e.data) return;
  if (e.data.type === 'explore') explore();
  if (e.data.type === 'folio') backdrop();
});

window.addEventListener('keydown', (e) => {
  if ((e.code === 'KeyP' || e.code === 'Escape') && !document.body.classList.contains('folio-open')) {
    if (e.code === 'Escape' && document.getElementById('fullmap-modal')?.classList.contains('hidden') === false) return;
    post({ type: 'city-request-folio' });
  }
});

// Mirror the loading bar to the page
const fill = document.getElementById('loading-progress');
let last = -1;
const tick = () => {
  if (document.body.classList.contains('city-ready')) return;
  const m = /scaleX\(([\d.]+)\)/.exec(fill?.style.transform || '');
  const v = m ? Math.round(parseFloat(m[1]) * 100) : 0;
  if (v !== last) post({ type: 'city-progress', value: v });
  last = v;
  setTimeout(tick, 200);
};
tick();
window.addEventListener('city-ready', () => post({ type: 'city-ready' }));
