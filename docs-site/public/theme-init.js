/*
 * Keeps the kit's theme attributes on <html> in sync with Starlight's light/dark; palette, variant
 * and contrast are stored here. Every change fires `jui-docs-theme-change` on `document`.
 */
(function () {
  var STORE = 'jui-docs-theme';
  var DEFAULTS = { palette: 'violet', variant: 'standard', contrast: 'normal' };
  var OPTIONS = {
    palette: ['violet', 'ocean', 'forest', 'ember'],
    variant: ['standard', 'accented'],
    contrast: ['normal', 'high'],
  };
  var MODES = ['light', 'dark', 'auto'];
  var root = document.documentElement;

  function load() {
    var state = Object.assign({}, DEFAULTS);
    try {
      var saved = JSON.parse(localStorage.getItem(STORE) || '{}');
      for (var key in OPTIONS) {
        if (OPTIONS[key].indexOf(saved[key]) !== -1) state[key] = saved[key];
      }
    } catch (e) {
      /* broken JSON or blocked storage: defaults */
    }
    return state;
  }

  function save(state) {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch (e) {
      /* private mode: in-memory only */
    }
  }

  var state = load();

  /* The kit's attribute (what jui.js suspendTransitions() sets); site.scss stops every transition under it. */
  var switchFrame = 0;
  function suspendTransitions() {
    root.setAttribute('data-jui-theme-switching', '');
    cancelAnimationFrame(switchFrame);
    switchFrame = requestAnimationFrame(function () {
      switchFrame = requestAnimationFrame(function () {
        root.removeAttribute('data-jui-theme-switching');
      });
    });
  }

  function notify(key, value) {
    document.dispatchEvent(new CustomEvent('jui-docs-theme-change', { detail: { key: key, value: value } }));
  }

  /** Starlight's stored preference: 'light' | 'dark' | 'auto'. */
  function modeSetting() {
    try {
      var stored = localStorage.getItem('starlight-theme');
      return stored === 'light' || stored === 'dark' ? stored : 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  function applyMode() {
    // Starlight sets data-theme="dark"|"light"; before its own inline script
    // runs, fall back to the OS preference so we never guess wrong.
    var theme = root.dataset.theme;
    if (theme !== 'dark' && theme !== 'light') {
      theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    if (root.getAttribute('data-mode') === theme) return false;
    root.setAttribute('data-mode', theme);
    return true;
  }

  function apply() {
    applyMode();
    root.setAttribute('data-palette', state.palette);
    root.setAttribute('data-variant', state.variant);
    root.setAttribute('data-contrast', state.contrast);
  }

  /* Light/dark always goes through Starlight's picker, so the two cannot drift apart. */
  function setMode(value) {
    var select = document.querySelector('starlight-theme-select select');
    if (select) {
      select.value = value;
      select.dispatchEvent(new Event('change'));
      return;
    }
    try {
      localStorage.setItem('starlight-theme', value === 'auto' ? '' : value);
    } catch (e) {
      /* in-memory only */
    }
    root.dataset.theme =
      value === 'auto' ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : value;
  }

  apply();

  // Starlight sets data-theme itself: observe the attribute.
  new MutationObserver(function () {
    if (!applyMode()) return;
    suspendTransitions();
    notify('mode', root.getAttribute('data-mode'));
  }).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  window.juiDocsTheme = {
    /** The theme as applied, plus `modeSetting`: what the user picked for light/dark. */
    get: function () {
      return Object.assign({ mode: root.getAttribute('data-mode'), modeSetting: modeSetting() }, state);
    },
    set: function (key, value) {
      if (key === 'mode') {
        // data-theme changes; the observer above updates data-mode and notifies.
        if (MODES.indexOf(value) !== -1) setMode(value);
        return;
      }
      if (!OPTIONS[key] || OPTIONS[key].indexOf(value) === -1) return;
      state[key] = value;
      save(state);
      suspendTransitions();
      apply();
      notify(key, value);
    },
  };

  /* Links to /storybook/ carry the current theme in Storybook's `globals` parameter. */
  function onStorybookLink(event) {
    var link = event.target instanceof Element && event.target.closest('a[href^="/storybook/"]');
    if (!link) return;
    var url = new URL(link.getAttribute('href'), location.href);
    var globals = [
      'theme:' + modeSetting(),
      'palette:' + state.palette,
      'variant:' + state.variant,
      'contrast:' + state.contrast,
    ];
    url.searchParams.set('globals', globals.join(';'));
    link.setAttribute('href', url.pathname + url.search + url.hash);
  }
  ['click', 'auxclick', 'contextmenu'].forEach(function (type) {
    document.addEventListener(type, onStorybookLink, true);
  });

  // Astro view transitions swap <head>/<body> but keep <html>; re-assert after.
  document.addEventListener('astro:after-swap', apply);
})();
