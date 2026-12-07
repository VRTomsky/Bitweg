# Konten einrichten (einmalig, ca. 10 Minuten)

Damit Registrieren, Freunde und Nachrichten funktionieren, braucht Bitweg eine Datenbank. Dafür nutzen wir **Supabase** (kostenlos für kleine Projekte).

## Überblick: alle SQL-Dateien

Jede Datei einmal im Supabase **SQL Editor** ausführen (**New query**, Inhalt einfügen, **Run**), in dieser Reihenfolge. Alle lassen sich gefahrlos erneut ausführen. Fehlt eine Erweiterung, läuft der Rest trotzdem; die App zeigt dann nur die jeweilige Funktion nicht.

| Datei | Wofür | Schritt |
|---|---|---|
| `schema.sql` | Konten, Profile, Freunde, Nachrichten, Anfeuern, Meldungen | 2 |
| `02-anhaenge.sql` | Bilder und Dateien im Chat | 5 |
| `03-gruppen.sql` | Gruppenchats | 6 |
| `04-gruppen-profil.sql` | Gruppenbild, Banner, Bio, Gruppen-Admins | 7 |
| `05-google-apple.sql` | Anmelden mit Google, Microsoft, Apple, GitHub, Discord (Benutzername automatisch) | 8 |
| `06-nachrichten-loeschen.sql` | Eigene Nachrichten löschen, Admin leert Chats | 10 |
| `07-admin-abzeichen.sql` | Rotes ADMIN neben dem Namen | 11 |
| `08-klassen.sql` | Gruppen bis 60 Mitglieder (ganze Klasse) | 12 |
| `09-gif-und-gruppen-loeschen.sql` | Animierte GIFs als Profil-/Titel-/Gruppenbild, Gründer und Admin können Gruppen löschen | 13 |
| `10-gif-ausschnitt.sql` | Gewählter Ausschnitt bei GIFs (Zuschneiden wie bei Fotos) | 13 |

Außerdem im Dashboard: Anmelde-Einstellungen (Schritt 3), Google-Login (Schritt 8), Einstellungen für eine Schulklasse (Schritt 12).

## 1. Supabase-Konto und Projekt

1. Geh auf **https://supabase.com** und klick **Start your project**.
2. **Continue with GitHub** (mit deinem GitHub-Konto VRTomsky).
3. **New project**:
   - Name: `laufzeit`
   - Database Password: auf **Generate a password** klicken. Das Passwort brauchst du für Bitweg nicht, gib es niemandem.
   - Region: **Central EU (Frankfurt)**
   - Plan: **Free**
4. **Create new project**, dann 1 bis 2 Minuten warten.

## 2. Datenbank anlegen

1. Links **SQL Editor** öffnen, **New query**.
2. Den kompletten Inhalt der Datei `supabase/schema.sql` hineinkopieren.
3. **Run** klicken. Unten muss stehen: *Success. No rows returned*.

## 3. Anmeldung einstellen

1. Links **Authentication**, dann **Sign In / Providers**, dann **Email**:
   - **Enable Email provider**: an
   - **Confirm email**: **aus** (empfohlen)
   - Speichern.

   Warum aus? Supabase schickt kostenlos nur sehr wenige E-Mails pro Stunde. Mit „aus“ funktioniert die Registrierung sofort, ohne Bestätigungsmail. „Passwort vergessen“ schickt trotzdem eine E-Mail.
2. **Authentication**, dann **URL Configuration**:
   - **Site URL**: `https://bitweg.de/`
   - **Redirect URLs** hinzufügen (die zwei Sternchen erlauben alles nach dem `/`):
     - `https://bitweg.de/**`
     - `http://127.0.0.1:5741/**`

   Wichtig: Steht bei Site URL noch `http://localhost:3000`, landet man nach „Weiter mit Google“ auf einer Fehlerseite.

## 4. Zugangsdaten an Claude geben

1. Links **Project Settings** (Zahnrad), dann **API Keys** bzw. **Data API**.
2. Diese zwei Werte kopieren:
   - **Project URL**, sieht aus wie `https://abcdefgh.supabase.co`
   - **anon public** Key (unter „Legacy API Keys“) oder **Publishable key** (`sb_publishable_...`)
3. Beide Claude schicken. Die trägt Claude in `app/js/config.js` ein.

**Niemals** den Key **service_role** oder **secret** weitergeben oder irgendwo eintragen. Der hat alle Rechte. Der „anon“- bzw. „publishable“-Key ist dagegen für Webseiten gedacht und darf öffentlich sein. Was er darf, regeln die Zugriffsregeln aus `schema.sql`.

## 5. Bilder und Dateien im Chat (Erweiterung)

1. **SQL Editor**, **New query**.
2. Inhalt von `supabase/02-anhaenge.sql` einfügen, **Run**.
3. Fertig. Der private Speicher „chat“ wird dabei automatisch angelegt (max. 5 MB pro Datei, nur Bilder, PDF, Text, ZIP). Dateien sehen nur Absender und Empfänger.

## 6. Gruppenchats (Erweiterung)

Erst nach Schritt 5 ausführen, die Gruppen nutzen denselben Speicher.

1. **SQL Editor**, **New query**.
2. Inhalt von `supabase/03-gruppen.sql` einfügen, **Run**.
3. Fertig. Unter **Freunde** erscheint oben „Gruppen“ mit dem Knopf „Neue Gruppe“. Regeln: nur eigene Freunde hinzufügen, höchstens 60 Mitglieder (mit `08-klassen.sql`, vorher 30), lesen und schreiben nur Mitglieder. Wer eine Gruppe gründet, kann sie umbenennen und Mitglieder entfernen.

Solange 03 nicht ausgeführt ist, zeigt die App statt der Gruppen einen Hinweis. Der normale Chat läuft trotzdem.

## 7. Gruppenbild, Banner, Bio und Admins (Erweiterung)

Erst nach Schritt 6 ausführen.

1. **SQL Editor**, **New query**.
2. Inhalt von `supabase/04-gruppen-profil.sql` einfügen, **Run**.
3. Fertig. In einer Gruppe oben auf den Namen tippen: Wer die Gruppe gegründet hat, kann Mitglieder **zum Admin** machen. Gründer und Admins können Gruppenbild, Banner, Name und Bio ändern. Admins können normale Mitglieder entfernen, Admins entfernen kann nur der Gründer.

Ohne 04 laufen Gruppen weiter wie bisher, nur ohne Bild, Bio und Admins.

## 8. Anmelden mit Google, Microsoft, Apple, GitHub und Discord (Erweiterung)

Danach gibt es auf Login- und Registrier-Seite Knöpfe wie **Weiter mit Google**. Jeder Knopf erscheint von selbst, sobald der Anbieter in Supabase eingeschaltet ist. Du kannst also nur die nehmen, die du willst, und andere später dazuschalten. Ab 4 Anbietern stehen die Knöpfe in zwei Spalten.

| Anbieter | Kosten | Abschnitt |
|---|---|---|
| Google | kostenlos | 8b |
| Microsoft | kostenlos (Microsoft verlangt ein Azure-Konto, siehe 8d) | 8d |
| GitHub | kostenlos | 8e |
| Discord | kostenlos | 8f |
| Apple | 99 $ pro Jahr (Apple Developer Program) | 8c |

Bei allen gilt: Der **Weiterleitungs-Link** (Callback) ist immer derselbe: `https://jpqpkoihjjumncilonik.supabase.co/auth/v1/callback`. Und das **Client Secret** kommt nur in Supabase, nicht in die App, nicht ins Repo und nicht in den Chat, auch nicht zu Claude.

### 8a. Datenbank (einmal, für alle)

1. **SQL Editor**, **New query**.
2. Inhalt von `supabase/05-google-apple.sql` einfügen, **Run**.

Ohne diesen Schritt scheitert das erste Anmelden mit Google & Co. mit „Database error saving new user“, weil die Anbieter keinen Bitweg-Benutzernamen mitbringen. Jetzt denkt sich die Datenbank einen aus, und die App fragt danach einmal, ob man ihn behalten oder ändern will.

### 8b. Google

1. **https://console.cloud.google.com** öffnen, oben **Projekt auswählen**, **Neues Projekt**, Name `Bitweg`, **Erstellen**.
2. Menü, **APIs & Dienste** (bzw. **Google Auth Platform**), **OAuth-Zustimmungsbildschirm** bzw. **Branding**:
   - App-Name: `Bitweg`, Support-E-Mail: deine
   - Zielgruppe: **Extern**
   - Autorisierte Domains: `bitweg.de` und `jpqpkoihjjumncilonik.supabase.co` (nicht nur `supabase.co`, das lehnt Google ab)
   - Datenzugriff/Bereiche: `openid`, `.../auth/userinfo.email`, `.../auth/userinfo.profile` (das sind die Standardwerte)
   - Unter **Zielgruppe** auf **App veröffentlichen** klicken. Sonst können sich nur eingetragene Testnutzer anmelden.
3. **Clients** (bzw. **Anmeldedaten**), **Client erstellen** bzw. **OAuth-Client-ID**:
   - Anwendungstyp: **Webanwendung**, Name: `Bitweg`
   - Autorisierte JavaScript-Quellen: `https://bitweg.de`
   - Autorisierte Weiterleitungs-URIs: `https://jpqpkoihjjumncilonik.supabase.co/auth/v1/callback`
   - **Erstellen**. Jetzt werden **Client-ID** und **Clientschlüssel** angezeigt.
4. Supabase: **Authentication**, **Sign In / Providers**, **Google**:
   - **Enable Sign in with Google**: an
   - **Client IDs**: die Client-ID, **Client Secret**: den Clientschlüssel
   - **Save**.

Der Clientschlüssel kommt nur in Supabase, nicht in die App und nicht ins Repo.

5. Auf derselben Seite (**Sign In / Providers**) **Allow manual linking** einschalten und speichern. Damit kann man unter **Profil bearbeiten → Anmelden mit** Google, Microsoft & Co. zu einem bestehenden E-Mail-Konto hinzufügen (und wieder trennen). Das gilt für alle Anbieter, nur einmal nötig.

### 8c. Apple

Braucht ein Konto im **Apple Developer Program** (https://developer.apple.com/programs, 99 $ pro Jahr).

1. **https://developer.apple.com/account**, **Certificates, IDs & Profiles**, **Identifiers**, **+**:
   - **App IDs**, Typ **App**, Description `Bitweg`, Bundle ID (Explicit) `de.bitweg.app`
   - Bei Capabilities **Sign in with Apple** anhaken, **Continue**, **Register**.
2. Wieder **Identifiers**, **+**, diesmal **Services IDs**:
   - Description `Bitweg Web`, Identifier `de.bitweg.web`, **Register**.
   - Den neuen Eintrag öffnen, **Sign in with Apple** anhaken, **Configure**:
     - Primary App ID: `de.bitweg.app`
     - Domains: `jpqpkoihjjumncilonik.supabase.co`
     - Return URLs: `https://jpqpkoihjjumncilonik.supabase.co/auth/v1/callback`
   - **Next**, **Done**, **Continue**, **Save**.
3. **Keys**, **+**: Name `Bitweg Login`, **Sign in with Apple** anhaken, **Configure**, App ID `de.bitweg.app` wählen, **Save**, **Continue**, **Register**.
   - **Download** lädt eine `.p8`-Datei. Das geht **nur einmal**, gut aufheben, niemandem geben.
   - Die **Key ID** notieren. Die **Team ID** steht oben rechts unter deinem Namen.
4. Supabase: **Authentication**, **Sign In / Providers**, **Apple**:
   - **Enable Sign in with Apple**: an
   - **Client IDs**: `de.bitweg.web`
   - **Secret Key (for OAuth)**: Apple will hier keinen festen Schlüssel, sondern einen daraus erzeugten. Den macht der Generator unten auf https://supabase.com/docs/guides/auth/social-login/auth-apple: **Account ID** = Team ID, **Service ID** = `de.bitweg.web`, dann die `.p8`-Datei auswählen (Key ID nur nötig, wenn die Datei umbenannt wurde), **Generate Secret Key**, Ergebnis hier einfügen. Der Schlüssel verlässt dabei den Browser nicht. **Der Generator geht nicht in Safari**, also am PC in Chrome, Edge oder Firefox.
   - **Save**.
5. Optional, nur wenn Apple-Nutzer „E-Mail verbergen“ wählen und trotzdem „Passwort vergessen“-Mails bekommen sollen: im Apple Developer Center unter **Services → Sign in with Apple for Email Communication** die Absenderadresse eintragen, mit der Supabase die Mails verschickt. Ohne das kommen Mails an die verborgene Apple-Adresse nicht an. Für Bitweg meist unwichtig: Apple-Nutzer melden sich mit Apple an und brauchen kein Passwort.

**Wichtig:** Dieser erzeugte Schlüssel läuft nach höchstens **6 Monaten** ab. Dann geht „Weiter mit Apple“ nicht mehr, bis du Schritt 4 mit derselben `.p8`-Datei wiederholst. Am besten gleich einen Kalender-Eintrag machen.

### 8d. Microsoft (in Supabase heißt es „Azure“)

Damit geht der Login mit privaten Microsoft-Konten (Outlook, Hotmail, Xbox) und mit Schul- oder Firmenkonten (Microsoft 365).

Microsoft lässt Apps nur in einem eigenen „Verzeichnis“ (Tenant) anlegen. Das bekommst du mit einem kostenlosen **Azure-Konto**: https://azure.microsoft.com/de-de/free. Microsoft fragt dort eventuell nach Telefon und Kreditkarte, nur zur Prüfung. Die App-Registrierung selbst kostet nichts. Du musst keinen kostenpflichtigen Dienst einschalten. Wenn die Probezeit endet, einfach **nicht** auf „Upgrade“ bzw. „Pay-as-you-go“ umstellen.

1. **https://entra.microsoft.com** öffnen und mit diesem Konto anmelden.
2. Links **Entra ID** (bzw. **Identität**), **App-Registrierungen**, **Neue Registrierung**:
   - Name: `Bitweg`
   - Unterstützte Kontotypen: **Konten in einem beliebigen Organisationsverzeichnis und persönliche Microsoft-Konten** (englisch: „Accounts in any organizational directory ... and personal Microsoft accounts“). Nur so klappt es mit Outlook- **und** Schulkonten.
   - Umleitungs-URI: Plattform **Web**, Adresse `https://jpqpkoihjjumncilonik.supabase.co/auth/v1/callback`
   - **Registrieren**.
3. Auf der Übersicht die **Anwendungs-ID (Client)** kopieren.
4. **Zertifikate & Geheimnisse**, **Geheime Clientschlüssel**, **Neuer geheimer Clientschlüssel**: Beschreibung `Supabase`, Gültig bis: **24 Monate**, **Hinzufügen**.
   - Jetzt sofort die Spalte **Wert** kopieren (nicht „Geheimnis-ID“). Der Wert wird nur dieses eine Mal ganz angezeigt.
5. Empfohlen: **Tokenkonfiguration**, **Optionalen Anspruch hinzufügen**, Typ **ID**, `xms_edov` anhaken, **Hinzufügen** (falls gefragt: Microsoft-Graph-Berechtigung mit erlauben). Damit sagt Microsoft, ob die E-Mail-Adresse bestätigt ist.
6. Supabase: **Authentication**, **Sign In / Providers**, **Azure**:
   - **Enable Sign in with Azure**: an
   - **Application (client) ID**: die Anwendungs-ID aus Schritt 3
   - **Secret Value**: der Wert aus Schritt 4
   - **Azure Tenant URL**: **leer lassen** (sonst geht es nur für ein einziges Verzeichnis)
   - **Save**.

**Wichtig:** Der geheime Clientschlüssel läuft nach 24 Monaten ab. Kalender-Eintrag machen, dann Schritt 4 und 6 wiederholen.

**Schulkonten:** Manche Schulen erlauben ihren Schülern keine fremden Apps. Dann zeigt Microsoft „Genehmigung durch Administrator erforderlich“. Das kann nur die IT der Schule freischalten. Bis dahin: mit E-Mail oder einem anderen Anbieter anmelden.

### 8e. GitHub

1. **https://github.com/settings/developers** öffnen (GitHub, Profilbild, **Settings**, ganz unten **Developer settings**), **OAuth Apps**, **New OAuth App**:
   - Application name: `Bitweg`
   - Homepage URL: `https://bitweg.de`
   - Authorization callback URL: `https://jpqpkoihjjumncilonik.supabase.co/auth/v1/callback`
   - **Enable Device Flow**: aus lassen
   - **Register application**.
2. Die **Client ID** kopieren.
3. **Generate a new client secret**, den Schlüssel sofort kopieren (wird nur einmal angezeigt).
4. Supabase: **Authentication**, **Sign In / Providers**, **GitHub**: **Enable Sign in with GitHub** an, **Client ID** und **Client Secret** eintragen, **Save**.

Läuft nicht ab.

### 8f. Discord

1. **https://discord.com/developers/applications** öffnen, mit deinem Discord-Konto anmelden, **New Application**, Name `Bitweg`, Bedingungen anhaken, **Create**.
2. Links **OAuth2**:
   - Die **Client ID** kopieren.
   - Bei **Client Secret** auf **Reset Secret**, bestätigen, den Schlüssel sofort kopieren.
   - Unter **Redirects** auf **Add Redirect**, `https://jpqpkoihjjumncilonik.supabase.co/auth/v1/callback` eintragen, unten **Save Changes**.
3. Supabase: **Authentication**, **Sign In / Providers**, **Discord**: **Enable Sign in with Discord** an, **Client ID** und **Client Secret** eintragen, **Save**.

Läuft nicht ab. Hinweis: Discord-Nutzer brauchen eine bestätigte E-Mail-Adresse bei Discord, sonst sagt die App „Der Anbieter hat keine bestätigte E-Mail-Adresse geschickt“.

### Gut zu wissen

- **Konto verbinden:** Wer sich mit E-Mail registriert hat, kann unter **Profil bearbeiten → Anmelden mit** auf **Verbinden** tippen. Danach geht der Login auch mit diesem Anbieter, sogar wenn dort eine andere E-Mail-Adresse hinterlegt ist. **Trennen** geht nur, solange noch eine andere Anmeldung übrig bleibt.
- **Gleiche E-Mail = gleiches Konto.** Wer schon mit E-Mail und Passwort registriert ist und dann „Weiter mit Google“ mit derselben Adresse nimmt, landet im selben Konto.
- **Apple kann die E-Mail verstecken.** Dann bekommt Bitweg eine Adresse wie `abc123@privaterelay.appleid.com`. Das ist normal, die App braucht die echte Adresse nicht.
- **Konten über Google & Co. haben erst mal kein Passwort.** Unter **Profil → Konto** gibt es dafür „Passwort festlegen“. Danach geht auch der Login mit E-Mail und Passwort.
- **In WhatsApp, Instagram und TikTok** blockt Google (oft auch die anderen) die Anmeldung im eingebauten Browser. Die App zeigt dort einen Hinweis, die Seite erst im richtigen Browser zu öffnen.
- **Lokale Version** (`start.bat`): Die Knöpfe gibt es dort auch, weil `http://127.0.0.1:5741/` schon bei den Redirect URLs steht (Schritt 3).

## 9. Datenschutzerklärung

Liegt unter `app/datenschutz.html` (online: https://bitweg.de/datenschutz.html), das Impressum unter `app/impressum.html`. Beide sind von Startseite, Login, Registrierung und Profil verlinkt. Bei Google steht genau diese Adresse auf der **Branding**-Seite. Wenn Bitweg neue Dienste bekommt, muss die Seite angepasst werden.

Supabase: Den Vertrag zur Auftragsverarbeitung (DPA) kannst du im Dashboard unter **Organization Settings → Legal Documents** anfordern bzw. unterschreiben.

Die Schriften (Fredoka, Nunito, JetBrains Mono) liegen in `app/fonts/` auf bitweg.de selbst und werden nicht mehr von Google Fonts geladen.

## 10. Nachrichten löschen und Chats leeren (Erweiterung)

Erst nach Schritt 7 ausführen.

1. **SQL Editor**, **New query**, Inhalt von `supabase/06-nachrichten-loeschen.sql` einfügen, **Run**.
2. Dich selbst zum Admin machen. Neue Query, `DEIN_BENUTZERNAME` durch deinen Benutzernamen ersetzen (ohne @, steht im Profil unter deinem Namen), **Run**:
   ```sql
   insert into public.app_admins (user_id)
   select id from public.profiles where username = 'DEIN_BENUTZERNAME'
   on conflict do nothing;
   ```
   Prüfen: `select p.username from public.app_admins a join public.profiles p on p.id = a.user_id;` muss deinen Namen zeigen.

Danach:
- **Alle** sehen an ihren eigenen Nachrichten „löschen“. Die Nachricht verschwindet samt Bild oder Datei für alle im Chat bzw. in der Gruppe.
- **Nur der Admin** sieht im Chat oben rechts einen Mülleimer: **Chat leeren** löscht alle Nachrichten, Bilder und Dateien in diesem Chat für beide.
- Admin wird man nur über den SQL Editor, nie über die App.

## 11. Rotes „Admin“ neben dem Namen (Erweiterung)

Erst nach Schritt 10 ausführen. **SQL Editor**, **New query**, Inhalt von `supabase/07-admin-abzeichen.sql` einfügen, **Run**. Danach steht neben dem Namen jedes Admins ein kleines rotes **ADMIN**: im Profil, in Suche, Freundesliste, Rangliste, Chat und Gruppen.

## 12. Für eine Schulklasse (wichtig vor dem ersten Einsatz)

In der Schule gehen meist alle Geräte über **eine** Internet-Adresse ins Netz. Supabase zählt manche Grenzen pro Adresse, also für die ganze Klasse zusammen.

1. **Gruppen bis 60 Mitglieder:** `supabase/08-klassen.sql` im SQL Editor ausführen (sonst passt eine Klasse mit 30 Schülern plus Lehrkraft nicht in eine Gruppe).
2. **Anmelde-Limit hochsetzen:** Supabase, **Authentication → Rate Limits**. „Sign-ups and sign-ins“ steht auf 30 pro 5 Minuten pro IP. Für eine Klasse auf z. B. **150** setzen, „Token refreshes“ ebenfalls großzügig lassen. **Save**.
3. **E-Mails:** Der eingebaute Versand schafft nur **2 E-Mails pro Stunde für das ganze Projekt**. „Passwort vergessen“ klappt dann für die meisten nicht. Lösungen:
   - Schüler nutzen **„Weiter mit Google“** (kein Passwort, keine Mail nötig), oder
   - eigenen Mailversand eintragen: **Authentication → Emails → SMTP Settings** (z. B. kostenlose Stufe bei Brevo oder Resend; dort Absenderadresse bestätigen und die SMTP-Daten eintragen). Danach unter **Rate Limits** das Mail-Limit erhöhen.
4. **Einschlafen in den Ferien:** Gratis-Projekte pausiert Supabase nach einer Woche ohne Nutzung. Der GitHub-Job **„Supabase wach halten“** (`.github/workflows/supabase-wach.yml`) fragt zweimal täglich die Datenbank, das verhindert es in der Regel. Garantiert ist das nicht: Nach den Ferien im Supabase-Dashboard kurz schauen, ob das Projekt läuft (sonst **Restore project**). GitHub selbst pausiert solche Jobs, wenn 60 Tage lang nichts im Repo passiert; dann unter **Actions** wieder einschalten.
5. **Geteilte Schul-PCs:** Ohne Konto bleibt der Lernstand im Browser und der nächste Schüler sieht ihn. Deshalb: Konto nutzen und nach der Stunde **ausloggen** (Profil → Konto → Ausloggen). Beim Ausloggen wird der Browser geleert.
6. **Rangliste:** XP werden im Browser berechnet. Wer sich mit den Entwicklerwerkzeugen auskennt, kann eigene XP verändern. Für Noten also nicht die Rangliste nehmen.

## 13. GIFs und Gruppen löschen (Erweiterung)

Erst nach Schritt 7 und 10 ausführen. **SQL Editor**, **New query**, Inhalt von `supabase/09-gif-und-gruppen-loeschen.sql` einfügen, **Run**.

- Legt den öffentlichen Speicher **media** an (nur GIF, höchstens 2 MB). Normale Bilder (JPG, PNG, WebP) werden weiter zugeschnitten und direkt im Profil gespeichert; GIFs landen unverändert in **media**, damit sie animiert bleiben.
- Hochladen darf jeder nur in seinen eigenen Ordner, Gruppenbilder nur Gründer und Gruppen-Admins.
- **Gruppen löschen:** der Gründer und der Bitweg-Admin (wenn er Mitglied ist). Für den Admin gibt es auf der Freunde-Seite neben jedem Freund und jeder Gruppe ein Drei-Punkte-Menü (Chat leeren, Freund entfernen, Gruppe verlassen, Gruppe löschen).

Ohne 09 zeigt die App beim GIF-Hochladen bzw. Gruppe-Löschen einen Hinweis, sonst läuft alles weiter.

Danach `supabase/10-gif-ausschnitt.sql` ausführen: GIFs lassen sich dann wie Fotos zuschneiden. Gespeichert wird das Original-GIF plus der gewählte Ausschnitt (`…gif#c=…`), angezeigt per CSS, damit es animiert bleibt.

## E-Mail und Passwort ändern

Geht in der App unter **Profil → Konto**, jeweils mit dem aktuellen Passwort. Bei einer neuen E-Mail schickt Supabase Bestätigungs-Links (meist an alte und neue Adresse). Wie viele Mails pro Stunde rausgehen, hängt am E-Mail-Versand: Mit dem eingebauten Supabase-Versand sind es nur wenige, mit eigenem SMTP (Authentication → Emails → SMTP Settings) deutlich mehr.

## Danach: Admin-Aufgaben

- **Meldungen ansehen:** Supabase, **Table Editor**, Tabelle `reports`. Dort steht, wer wen warum gemeldet hat.
- **Nutzer sperren oder löschen:** **Authentication**, **Users**, beim Nutzer auf die drei Punkte.
- **Passwort für jemanden zurücksetzen:** Bei **Authentication**, **Users** „Send password recovery“.
