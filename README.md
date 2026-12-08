# ALPHA PRJCT

Sito ALPHA PRJCT realizzato con [Next.js](https://nextjs.org) (App Router) e TypeScript.

## Avvio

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
components/              banner, modulo di accesso, guardia di accesso, popup dei vantaggi
lib/                     verifica del codice di accesso e rilevamento dell'area business
public/assets/           immagini e video (ex Asset/)
```

Le pagine condivise tra area standard e Business Room mostrano la variante business
(banner video, contenuti ridotti) quando l'URL contiene `?source=business`.

I vecchi indirizzi del sito statico (es. `/Item/start.html`, `/Asset/…`) vengono reindirizzati
alle nuove route tramite `next.config.ts`.

> Nota: il controllo del codice di accesso avviene nel browser (hash SHA-256 + `sessionStorage`),
> esattamente come nella versione statica. Non è una protezione reale dei contenuti.
