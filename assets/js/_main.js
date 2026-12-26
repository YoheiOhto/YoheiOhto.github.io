/* ==========================================================================
   Various functions that we want to use within the template
   ========================================================================== */

const preference = window.matchMedia('(prefers-color-scheme: dark)');

function savedTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function determineComputedTheme() {
  const saved = savedTheme();
  return saved === 'dark' || saved === 'light' ? saved : preference.matches ? 'dark' : 'light';
}

function setTheme(theme = determineComputedTheme()) {
  const dark = theme === 'dark';
  if (dark) document.documentElement.dataset.theme = 'dark';
  else delete document.documentElement.dataset.theme;
  themeItem.querySelector('button').setAttribute('aria-pressed', String(dark));
  const icon = document.querySelector('#theme-icon');
  icon.classList.toggle('fa-moon', dark);
  icon.classList.toggle('fa-sun', !dark);
}

function toggleTheme() {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage may be unavailable in private browsing.
  }
}

setTheme();
preference.addEventListener('change', () => setTheme());
themeItem.querySelector('button').addEventListener('click', toggleTheme);

const plots = document.querySelectorAll('pre > code.language-plotly');
if (plots.length) {
  window.addEventListener('load', async () => {
    if (!window.Plotly) return;
    const { plotlyDarkLayout, plotlyLightLayout } = await import('./theme.js');
    const theme = determineComputedTheme() === 'dark' ? plotlyDarkLayout : plotlyLightLayout;
    for (const code of plots) {
      const { data, layout = {} } = JSON.parse(code.textContent);
      const chart = document.createElement('div');
      code.parentElement.after(chart);
      layout.template = { ...theme, ...layout.template };
      await window.Plotly.react(chart, data, layout);
      code.parentElement.hidden = true;
    }
  });
}
