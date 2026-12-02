// Bilder mit gespeichertem Ausschnitt anzeigen (fuer animierte GIFs).
// Ein GIF wird nicht neu gerendert, sonst waere es ein Standbild. Stattdessen haengt der gewaehlte
// Ausschnitt an der Adresse: ".../bild.gif#c=sx,sy,sw,sh" (Anteile von Breite/Hoehe, siehe cropper.js).
// Angezeigt wird das GIF dann als Hintergrund mit passender Groesse und Position: es bleibt animiert.

import { h } from './util.js';

const CROP = /#c=([0-9.]+),([0-9.]+),([0-9.]+),([0-9.]+)$/;

/** Adresse ohne Ausschnitt und der Ausschnitt selbst (oder null) */
export function splitCrop(src) {
  const s = String(src || '');
  const m = s.match(CROP);
  if (!m) return { url: s, crop: null };
  const [sx, sy, sw, sh] = m.slice(1).map(Number);
  const ok = [sx, sy, sw, sh].every(Number.isFinite) && sw > 0 && sh > 0 && sw <= 1 && sh <= 1;
  return { url: s.replace(CROP, ''), crop: ok ? { sx, sy, sw, sh } : null };
}

/** Ausschnitt an eine Bild-Adresse haengen */
export function withCrop(url, c) {
  return `${url}#c=${c.sx},${c.sy},${c.sw},${c.sh}`;
}

/** CSS fuer ein Hintergrundbild, mit Ausschnitt falls vorhanden (Banner, Profilbilder) */
export function bgStyle(src) {
  if (!src) return { backgroundImage: '', backgroundSize: '', backgroundPosition: '', backgroundRepeat: '' };
  const { url, crop } = splitCrop(src);
  const style = { backgroundImage: `url("${url}")`, backgroundSize: '', backgroundPosition: '', backgroundRepeat: '' };
  if (crop) {
    // Breite so, dass der Ausschnitt genau die Flaeche fuellt; Hoehe folgt dem Seitenverhaeltnis
    style.backgroundSize = `${(100 / crop.sw).toFixed(3)}% auto`;
    const px = crop.sw < 1 ? (crop.sx / (1 - crop.sw)) * 100 : 50;
    const py = crop.sh < 1 ? (crop.sy / (1 - crop.sh)) * 100 : 50;
    style.backgroundPosition = `${px.toFixed(3)}% ${py.toFixed(3)}%`;
    style.backgroundRepeat = 'no-repeat';
  }
  return style;
}

/** Hintergrund auf ein bestehendes Element setzen (Vorschau im Editor) */
export function applyBg(el, src) {
  Object.assign(el.style, bgStyle(src));
}

/**
 * Bild-Element: normales <img>, bei Ausschnitt ein <span> mit Hintergrund.
 * opts: { cls, size, alt, attrs }
 */
export function picEl(src, { cls = 'avatar', size = 48, alt = '', attrs = {} } = {}) {
  const { url, crop } = splitCrop(src);
  if (!crop) return h('img', { class: cls, src: url, alt, width: size, height: size, ...attrs });
  return h('span', {
    class: `${cls} is-cropped`,
    role: alt ? 'img' : null,
    'aria-label': alt || null,
    'aria-hidden': alt ? null : 'true',
    style: { width: `${size}px`, height: `${size}px`, ...bgStyle(src) },
  });
}
