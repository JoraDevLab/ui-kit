(function () {
  // Never put a closing script tag in this file: it is inlined verbatim into <head>.
  // Options and storage keys: README.md of @joradev/ui-kit-core.
  var s = document.currentScript;
  var prefix = (s && s.getAttribute('data-jui-storage-prefix')) || 'jui-';
  var defMode = (s && s.getAttribute('data-jui-default-mode')) || 'auto';
  var h = document.documentElement;
  // A default the site sets on the script tag; an unknown value falls back to the kit's own.
  function def(slot, allowed, fallback) {
    var v = s && s.getAttribute('data-jui-default-' + slot);
    return allowed.indexOf(v) !== -1 ? v : fallback;
  }
  function read(slot, allowed, fallback) {
    var v = null;
    try {
      v = localStorage.getItem(prefix + slot);
    } catch (e) {
      /* storage blocked */
    }
    return allowed.indexOf(v) !== -1 ? v : fallback;
  }
  var mode = read('mode', ['light', 'dark'], defMode === 'light' || defMode === 'dark' ? defMode : null);
  if (mode) h.setAttribute('data-mode', mode);
  var palettes = ['violet', 'ocean', 'forest', 'ember'];
  var variants = ['standard', 'accented'];
  h.setAttribute('data-palette', read('palette', palettes, def('palette', palettes, 'forest')));
  h.setAttribute('data-variant', read('variant', variants, def('variant', variants, 'standard')));
  h.setAttribute('data-text-scale', read('text-scale', ['s', 'm', 'l', 'xl'], 'm'));
  if (read('contrast', ['normal', 'high'], 'normal') === 'high') h.setAttribute('data-contrast', 'high');
})();
