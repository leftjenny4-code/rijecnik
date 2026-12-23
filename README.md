# Rijecnik — projekat

## Šta je uključeno
- `index.html` — izgled igre
- `game.js` — pravila igre i bosanski skup slova
- `manifest.json` — PWA postavke
- `service-worker.js` — keširanje za rad bez interneta
- `icons/` — ikone aplikacije

## 1. Objavljivanje na GitHub Pages
1. Na GitHubu napravi novi **Public** repository, npr. `rijecnik`.
2. Raspakuj ZIP na računaru.
3. U repository klikni **Add file → Upload files**.
4. Prevuci sve fajlove i folder `icons` (ne samo ZIP).
5. Klikni **Commit changes**.
6. Otvori **Settings → Pages**.
7. Pod **Build and deployment** izaberi **Deploy from a branch**.
8. Izaberi `main` i `/ (root)`, pa **Save**.
9. Sačekaj objavu. Link će biti `https://TVOJ-GITHUB-NADIMAK.github.io/rijecnik/`.

## 2. Instalacija kao aplikacija (PWA)
1. Otvori objavljeni HTTPS link u Chromeu na Androidu.
2. Iz menija izaberi **Install app** ili **Add to Home screen**.
3. Aplikacija će se pojaviti na početnom ekranu. Nakon prvog učitavanja osnovni sadržaj radi i bez interneta.

## 3. APK preko PWABuildera
1. Prvo objavi stranicu na GitHub Pages.
2. Otvori https://www.pwabuilder.com/
3. Unesi svoj GitHub Pages URL i pokreni provjeru.
4. Otvori **Package for Stores → Android** i prati korake za generisanje Android paketa.
5. PWABuilder može tražiti dodatne postavke i Google Play potpisivanje. Za direktnu instalaciju koristi potpisani APK ako ga alat ponudi; AAB je namijenjen prvenstveno Google Playu.

## Važna napomena
Ovo je početna verzija prototipa. Rječnik je mali i treba ga proširiti/lektorisati prije javnog predstavljanja. Trenutna dnevna riječ se računa po danu, a dugme „Nova igra“ ponavlja dnevnu riječ. Statistika se čuva lokalno u pregledniku, ne sinhronizuje se između uređaja.

## Lokalno testiranje
Za PWA funkcije koristi HTTPS ili lokalni server. Sam `file://` prikaz ne aktivira service worker.
