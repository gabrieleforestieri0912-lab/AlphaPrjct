# ALPHA PRJCT

Sito ALPHA PRJCT realizzato con [Next.js](https://nextjs.org) (App Router) e TypeScript.

## Avvio

Copia `.env.example` in `.env` e compila i codici di accesso e `SESSION_SECRET`
(sull'hosting, ad es. Vercel, imposta le stesse variabili d'ambiente).

```bash
npm install
npm run dev        # sviluppo su http://localhost:3000
npm run build      # build di produzione (tutte le pagine sono statiche)
npm start          # serve la build di produzione
npm run lint       # ESLint
npm run typecheck  # controllo dei tipi TypeScript
```

## Struttura

```
app/                     una cartella per pagina (page.tsx, più page.css se la pagina ha stili propri)
  page.tsx               /                 accesso con codice
  home/                  /home             homepage (richiede il codice)
  business/              /business         homepage Business Room (richiede il codice business)
  business/access/       /business/access  accesso Business Room
  item/…                 /item/*           sezioni (Inizia da qui, Upgrade, Vantaggi, …)
  courses/…              /courses/*        corsi
  services/…             /services/*       Deluxe, Business Room, Elite
  warrior-body/…         /warrior-body/*   allenamento, alimentazione, integrazione
  globals.css            stili comuni (ex Source/style.css)
  business/business.css  tema blu della Business Room (ex Source/business.css)
app/actions/access.ts    Server Action che verifica il codice e apre la sessione
proxy.ts                 protegge le pagine riservate prima che vengano servite
components/              banner, icone, voci di menu, modulo di accesso, popup dei vantaggi
lib/access-areas.ts      quali pagine richiedono quale codice
lib/auth.ts              verifica dei codici e cookie di sessione firmati (solo server)
public/assets/           immagini e video (ex Asset/)
```

Le pagine condivise tra area standard e Business Room mostrano la variante business
(banner video, contenuti ridotti) quando l'URL contiene `?source=business`.

I vecchi indirizzi del sito statico (es. `/Item/start.html`, `/Asset/…`) vengono reindirizzati
alle nuove route tramite `next.config.ts`.

## Accesso

- Il codice viene verificato sul server confrontandolo con le variabili del `.env`
  (`ACCESS_CODE`/`BUSINESS_ACCESS_CODE` in chiaro, oppure i loro SHA-256 in `*_HASH`).
- Se è corretto viene impostato un cookie `httpOnly` firmato con `SESSION_SECRET`, valido 24 ore.
- `proxy.ts` controlla il cookie a ogni richiesta: senza sessione valida si torna al modulo di accesso.
  - Pubbliche: `/` e `/business/access`.
  - Solo codice standard: `/home`.
  - Solo codice Business Room: `/business`, `/item/business-info` e i corsi presenti solo lì.
  - Tutte le altre pagine: uno qualsiasi dei due codici.
- Le regole sono in `lib/access-areas.ts`.
