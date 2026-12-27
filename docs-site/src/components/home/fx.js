// Behaviour of the fx.css blocks on the home page; each effect is opt-in by a data-fx-* attribute.
// initFx({ jui, root = document }) -> { destroy() }

const AXES = ['mode', 'palette', 'variant', 'contrast'];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const html = document.documentElement;
let juiApi = null;

function pageTheme() {
  if (juiApi?.currentTheme) return juiApi.currentTheme();
  return {
    mode: html.getAttribute('data-mode') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'),
    palette: html.getAttribute('data-palette') || 'forest',
    variant: html.getAttribute('data-variant') || 'standard',
    contrast: html.getAttribute('data-contrast') === 'high' ? 'high' : 'normal',
  };
}

function setAxis(axis, value) {
  if (juiApi?.setTheme) return juiApi.setTheme(axis, value);
  if (axis === 'contrast' && value !== 'high') html.removeAttribute('data-contrast');
  else html.setAttribute(`data-${axis}`, value);
  document.dispatchEvent(new CustomEvent('jui:themechange', { detail: { axis, value } }));
}

/** Applies several axes at once. */
export function applyTheme(axes) {
  for (const axis of AXES) if (axes[axis]) setAxis(axis, axes[axis]);
}

// Pressed state of the [data-fx-apply] tiles that match the page theme.
function syncPressed(root) {
  const t = pageTheme();
  root.querySelectorAll('[data-fx-apply]').forEach((el) => {
    const spec = el.getAttribute('data-fx-apply');
    const want = {};
    if (spec)
      spec
        .trim()
        .split(/\s+/)
        .forEach((p) => {
          const [a, v] = p.split(':');
          want[a] = v;
        });
    else
      AXES.forEach((a) => {
        want[a] = el.getAttribute(`data-${a}`) || (a === 'contrast' ? 'normal' : undefined);
      });
    const on = AXES.every((a) => want[a] === undefined || want[a] === t[a]);
    el.setAttribute('aria-pressed', String(on));
  });
}

// [data-fx-count]: counts the number in the element's first text node (units in child
// elements such as <small>KB</small> stay untouched). The HTML already holds the final value.
function setupCount(el, cleanups) {
  const node = el.firstChild;
  const m = node?.nodeType === 3 ? node.nodeValue.match(/^(\D*)(\d+)(.*)$/s) : null;
  if (!m) return;
  const [, pre, num, post] = m;
  const target = Number(num);
  if (reduced()) return;
  // Already on screen: keep the final value; restarting from 0 would flash it away.
  const box = el.getBoundingClientRect();
  if (box.bottom > 0 && box.top < innerHeight) return;
  // Off screen: start from 0 now, while nobody sees it, and count up once it shows.
  node.nodeValue = pre + 0 + post;
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(),
        dur = 900;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        node.nodeValue = pre + Math.round(target * (1 - Math.pow(1 - p, 3))) + post;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    { threshold: 0.3 },
  );
  io.observe(el);
  cleanups.push(() => {
    io.disconnect();
    node.nodeValue = pre + num + post;
  });
}

// .fx-aurora--drift: pause the drift while the layer is out of view.
function setupDrift(el, cleanups) {
  const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-fx-offscreen', !e.isIntersecting));
  io.observe(el);
  cleanups.push(() => {
    io.disconnect();
    el.removeAttribute('data-fx-offscreen');
  });
}

export function initFx({ jui = null, root = document } = {}) {
  juiApi = jui;
  const cleanups = [];

  syncPressed(root);
  const onTheme = () => syncPressed(root);
  document.addEventListener('jui:themechange', onTheme);
  const mo = new MutationObserver(onTheme);
  mo.observe(html, { attributes: true, attributeFilter: AXES.map((a) => `data-${a}`) });
  const mq = matchMedia('(prefers-color-scheme: light)');
  mq.addEventListener?.('change', onTheme);

  root.querySelectorAll('[data-fx-count]').forEach((el) => setupCount(el, cleanups));
  root.querySelectorAll('.fx-aurora--drift').forEach((el) => setupDrift(el, cleanups));

  // Theme matrix tiles. (The kit's own [data-jui-theme] controls are handled by jui.js, or
  // by the page: home.ts routes them through the site's theme store.)
  const onClick = (event) => {
    const t = event.target instanceof Element ? event.target : null;
    const apply = t?.closest('[data-fx-apply]');
    if (!apply) return;
    // data-fx-apply="mode:dark palette:ember" or, on a themed tile, its own data-* axes.
    const axes = {};
    const spec = apply.getAttribute('data-fx-apply');
    if (spec) {
      for (const pair of spec.trim().split(/\s+/)) {
        const [a, v] = pair.split(':');
        if (AXES.includes(a) && v) axes[a] = v;
      }
    } else {
      for (const a of AXES) {
        const v = apply.getAttribute(`data-${a}`);
        if (v) axes[a] = v;
      }
    }
    if (!axes.contrast) axes.contrast = 'normal'; // a tile without data-contrast means normal
    applyTheme(axes);
  };
  window.addEventListener('click', onClick, true);

  return {
    destroy() {
      cleanups.forEach((f) => f());
      document.removeEventListener('jui:themechange', onTheme);
      mq.removeEventListener?.('change', onTheme);
      mo.disconnect();
      window.removeEventListener('click', onClick, true);
    },
  };
}
