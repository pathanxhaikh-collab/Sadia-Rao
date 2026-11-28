const root = document.documentElement;
for (const input of document.querySelectorAll('[data-pref]')) {
  const key = input.dataset.pref;
  input.checked = root.dataset[key] === 'true';
  input.addEventListener('change', () => {
    root.dataset[key] = input.checked;
    const prefs = {};
    for (const control of document.querySelectorAll('[data-pref]')) prefs[control.dataset.pref] = control.checked;
    try { localStorage.setItem('sadia-display', JSON.stringify(prefs)); } catch {}
  });
}
const settings = document.querySelector('.settings');
document.addEventListener('click', event => {
  if (!settings.contains(event.target)) settings.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && settings.open) {
    settings.open = false;
    settings.querySelector('summary').focus();
  }
});
const intro = document.querySelector('#intro');
let seen = false;
try { seen = sessionStorage.getItem('sadia-welcome') === 'done'; } catch {}
if (intro && !seen && typeof intro.showModal === 'function') {
  intro.showModal();
  const start = performance.now();
  const bar = intro.querySelector('progress');
  const timer = setInterval(() => {
    bar.value = Math.min(100, (performance.now() - start) / 200);
    if (bar.value === 100) intro.close();
  }, 100);
  intro.addEventListener('close', () => {
    clearInterval(timer);
    try { sessionStorage.setItem('sadia-welcome','done'); } catch {}
  }, {once:true});
}
for (const card of document.querySelectorAll('.tilt,.art')) {
  card.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || root.dataset.motion !== 'true') return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--tilt', (event.clientX - box.left - box.width / 2) / box.width * 9 + 'deg');
  });
  card.addEventListener('pointerleave', () => card.style.removeProperty('--tilt'));
}
