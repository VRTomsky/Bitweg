// Google, Microsoft, Apple, GitHub, Discord: Logos und der Bereich "Anmelden mit" im Profil (Konto verbinden / trennen)

import { t } from '../i18n.js';
import { h, toast, confirmDialog } from '../util.js';
import { PROVIDERS, loginProviders, linkedProviders, linkProvider, unlinkProvider, germanError } from '../cloud.js';

export const GOOGLE_SVG = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
export const APPLE_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
export const MICROSOFT_SVG = '<svg viewBox="0 0 21 21" width="20" height="20" aria-hidden="true"><rect x="1" y="1" width="9" height="9" fill="#F25022"/><rect x="11" y="1" width="9" height="9" fill="#7FBA00"/><rect x="1" y="11" width="9" height="9" fill="#00A4EF"/><rect x="11" y="11" width="9" height="9" fill="#FFB900"/></svg>';
export const GITHUB_SVG = '<svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
export const DISCORD_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.028C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.1 14.1 0 0 0 1.226-1.994.076.076 0 0 0-.042-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>';
export const PROVIDER_ICON = { google: GOOGLE_SVG, azure: MICROSOFT_SVG, apple: APPLE_SVG, github: GITHUB_SVG, discord: DISCORD_SVG };
// 'azure' ist der Supabase-Name fuer "Mit Microsoft anmelden"
export const PROVIDER_NAME = { google: 'Google', azure: 'Microsoft', apple: 'Apple', github: 'GitHub', discord: 'Discord' };

/**
 * "Anmelden mit": Google, Microsoft & Co. zum Konto hinzufuegen oder wieder trennen.
 * beforeLeave: wird vor der Weiterleitung zum Anbieter aufgerufen (z. B. offene Aenderungen speichern).
 * Zeigt sich nur, wenn mindestens ein Anbieter in Supabase eingeschaltet (oder schon verbunden) ist.
 */
export function connectedAccounts({ beforeLeave } = {}) {
  const box = h('div', { class: 'linked', hidden: true });

  async function paint() {
    let enabled;
    let mine;
    try {
      [enabled, mine] = await Promise.all([loginProviders(), linkedProviders()]);
    } catch (err) {
      console.warn('Bitweg: verbundene Konten nicht lesbar', err);
      return;
    }
    const shown = PROVIDERS.filter(p => enabled.includes(p) || mine.includes(p));
    if (!shown.length) { box.hidden = true; return; }
    box.replaceChildren(
      h('p', { class: 'eyebrow' }, t('Anmelden mit', 'Sign in with')),
      h('ul', { class: 'linked-list' }, shown.map(p => row(p, mine))),
      h('p', { class: 'muted linked-note' }, t('Verbunden heißt: Du kannst dich auch mit diesem Konto einloggen. Andere sehen das nicht.', 'Connected means: you can also log in with this account. Others don\'t see this.')));
    box.hidden = false;
  }

  function row(p, mine) {
    const on = mine.includes(p);
    const name = PROVIDER_NAME[p];
    let btn = null;
    if (!on) {
      btn = h('button', {
        type: 'button', class: 'btn btn-small btn-sky',
        onclick: async () => {
          btn.disabled = true;
          btn.textContent = t('Einen Moment ...', 'One moment ...');
          try {
            if (beforeLeave) await beforeLeave();
            const inPage = await linkProvider(p);
            if (inPage) { toast(t(`${name} ist jetzt verbunden`, `${name} is now connected`)); paint(); }
            // sonst: Browser geht gerade zum Anbieter und kommt danach zurueck
          } catch (err) {
            toast(t('Verbinden hat nicht geklappt', 'Connecting didn\'t work'), germanError(err));
            btn.disabled = false;
            btn.textContent = t('Verbinden', 'Connect');
          }
        },
      }, t('Verbinden', 'Connect'));
    } else if (mine.length >= 2) {
      // Trennen nur, wenn danach noch eine andere Anmeldung bleibt
      btn = h('button', {
        type: 'button', class: 'btn btn-small btn-ghost',
        onclick: async () => {
          if (!(await confirmDialog({ title: t(`${name} trennen?`, `Disconnect ${name}?`), text: t(`Danach kannst du dich nicht mehr mit ${name} einloggen. Dein Konto, Fortschritt und deine Freunde bleiben.`, `After that you can no longer log in with ${name}. Your account, progress and friends stay.`), ok: t('Trennen', 'Disconnect') }))) return;
          btn.disabled = true;
          try {
            await unlinkProvider(p);
            toast(t(`${name} getrennt`, `${name} disconnected`));
            paint();
          } catch (err) {
            toast(t('Trennen hat nicht geklappt', 'Disconnecting didn\'t work'), germanError(err));
            btn.disabled = false;
          }
        },
      }, t('Trennen', 'Disconnect'));
    }
    return h('li', { class: 'linked-row' },
      h('span', { class: `linked-icon is-${p}`, html: PROVIDER_ICON[p] }),
      h('span', { class: 'linked-name' }, h('b', {}, name), h('small', { class: on ? 'is-on' : 'muted' }, on ? t('Verbunden', 'Connected') : t('Nicht verbunden', 'Not connected'))),
      btn);
  }

  paint();
  return box;
}
