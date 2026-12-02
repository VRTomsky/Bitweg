// Drei-Punkte-Menue neben einem Eintrag (Freund, Gruppe). Kleines Popup mit Aktionen.
// items: [{ label, icon?, danger?, onClick }] oder null (wird uebersprungen)

import { h } from '../util.js';
import { icon } from '../icons.js';
import { t } from '../i18n.js';

let open = null;
function close() {
  open?.menu.remove();
  open?.btn.setAttribute('aria-expanded', 'false');
  open = null;
}
document.addEventListener('click', e => { if (open && !e.target.closest('.row-menu, .row-menu-btn')) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
window.addEventListener('hashchange', close);
window.addEventListener('scroll', close, { passive: true });

export function rowMenu(items, label = t('Weitere Aktionen', 'More actions')) {
  const list = items.filter(Boolean);
  if (!list.length) return null;
  const btn = h('button', {
    type: 'button', class: 'icon-btn row-menu-btn', 'aria-haspopup': 'menu', 'aria-expanded': 'false',
    'aria-label': label, title: label, html: icon('more', 22),
    onclick: e => {
      e.preventDefault();
      e.stopPropagation();
      if (open?.btn === btn) { close(); return; }
      close();
      const r = btn.getBoundingClientRect();
      const menu = h('div', { class: 'row-menu', role: 'menu' }, list.map(item => h('button', {
        type: 'button', role: 'menuitem', class: `row-menu-item${item.danger ? ' is-danger' : ''}`,
        onclick: () => { close(); item.onClick(); },
      }, item.icon ? h('span', { html: icon(item.icon, 18) }) : null, h('span', {}, item.label))));
      document.body.append(menu);
      // unter dem Knopf, rechtsbuendig, nicht aus dem Bild ragen
      const w = menu.offsetWidth;
      const hgt = menu.offsetHeight;
      const left = Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w));
      const top = r.bottom + 6 + hgt > window.innerHeight - 8 ? Math.max(8, r.top - hgt - 6) : r.bottom + 6;
      Object.assign(menu.style, { left: `${left}px`, top: `${top}px` });
      btn.setAttribute('aria-expanded', 'true');
      open = { btn, menu };
      menu.querySelector('button')?.focus();
    },
  });
  return btn;
}
