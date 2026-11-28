(() => {
  const root = document.documentElement;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('sadia-display') || '{}') || {}; } catch {}
  const defaults = {dark: false, glass: true, motion: !matchMedia('(prefers-reduced-motion: reduce)').matches};
  for (const [key, value] of Object.entries(defaults)) {
    root.dataset[key] = typeof saved[key] === 'boolean' ? saved[key] : value;
  }
})();
