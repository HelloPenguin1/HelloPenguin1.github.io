// Theme toggle. The saved choice wins; without one, follow the system setting.
const root = document.documentElement;
const toggle = document.querySelector('.theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const saved = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
const show = theme => {
  root.dataset.theme = theme;
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
};
toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  show(next);
  try { localStorage.setItem('theme', next); } catch {}
});
systemDark.addEventListener('change', e => { if (!saved()) show(e.matches ? 'dark' : 'light'); });
show(root.dataset.theme);
