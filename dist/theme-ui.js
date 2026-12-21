'use strict';
(() => {
  const key = 'medical-forms-theme';
  const themes = new Set(['eva', 'light', 'graphite', 'paper', 'mint', 'navy', 'neutral-black', 'neutral-white']);
  const evaThemes = new Set(['eva', 'graphite', 'navy']);
  const darkStyle = document.getElementById('dark-theme-style');
  let initial;
  try { initial = localStorage.getItem(key); } catch { /* Storage is optional. */ }

  function apply(value) {
    const theme = themes.has(value) ? value : 'eva';
    document.documentElement.dataset.theme = theme;
    darkStyle.media = evaThemes.has(theme) ? 'screen' : 'not all';
    return theme;
  }

  const theme = apply(initial);
  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.getElementById('theme-select');
    const calculator = document.getElementById('calculator-frame');
    // The sandboxed srcdoc has an opaque origin; send only the preset name.
    const syncCalculator = () => calculator.contentWindow?.postMessage({
      type: 'medical-forms-theme', theme: picker.value
    }, '*');
    picker.value = theme;
    calculator.addEventListener('load', syncCalculator);
    syncCalculator();
    picker.addEventListener('change', () => {
      picker.value = apply(picker.value);
      syncCalculator();
      try { localStorage.setItem(key, picker.value); } catch { /* Keep the current selection even without storage. */ }
    });
    picker.closest('label').hidden = false;
  }, {once: true});
})();
