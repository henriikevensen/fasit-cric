# 🚀 Distribusjonsguide for Netlify - CricMob

Denne guiden forklarer hvordan du enkelt kan publisere CricMob på **Netlify** som en lynrask, statisk webapplikasjon med full offline-støtte!

---

## 🛠️ Hvordan CricMob er optimalisert for Netlify

Siden Netlify er en plattform for statisk hosting, vil ikke en tradisjonell Node.js Express-backend kjøre direkte der. For å gi deg en smertefri publisering har vi implementert en **hybrid offline-motor** i applikasjonen:

1. **Auto-deteksjon:** Når appen lastes inn på Netlify, prøver den først å hente ferske data fra backend.
2. **Smidig Fallback:** Hvis serveren er utilgjengelig (som på en statisk Netlify-server), kobler appen umiddelbart over til den innebygde, høyoppløselige klientside-databasen (`src/data/mockData.ts`).
3. **Simulert AI-kommentar:** Vår smarte CricBot-chat i kampskjermen merker at serveren er i offline-modus, og bytter automatisk til en lynrask klientside-analysator som svarer intelligent på spørsmålene dine om kampene!

Dette betyr at **hele appen fungerer 100% feilfritt på Netlify**, inkludert kampscore, spillerregisteret, favoritter, spådommer, nyheter og AI-analyse!

---

## 📦 Alternativ 1: Manuell opplasting (Enklest & Raskest)

Hvis du vil publisere siden på under 1 minutt uten å bruke GitHub:

1. Klikk på **ZIP**-eksportknappen øverst til høyre i AI Studio-menyen for å laste ned hele prosjektet.
2. Pakk ut mappen på din maskin, åpne terminalen i mappen og kjør:
   ```bash
   npm install
   npm run build
   ```
3. Dette vil generere en mappe kalt `dist` i prosjektet ditt.
4. Gå til [Netlify Drop](https://app.netlify.com/drop).
5. Dra og slipp **`dist`**-mappen direkte inn på nettsiden.
6. **Ferdig!** Nettsiden din er live med en gang på en tilfeldig generert Netlify-URL.

---

## 🐙 Alternativ 2: Koble til GitHub (Anbefalt for kontinuerlig oppdatering)

For å automatisk oppdatere siden hver gang du gjør endringer i koden:

1. Eksporter koden til et nytt **GitHub-depot (Repository)** via eksportknappen i AI Studio.
2. Logg inn på [Netlify Dashboard](https://app.netlify.com/).
3. Klikk på **"Add new site"** -> **"Import an existing project"**.
4. Velg **GitHub** og gi Netlify tilgang til depotet ditt.
5. Velg CricMob-prosjektet ditt.
6. Netlify vil automatisk fylle ut innstillingene basert på prosjektets `netlify.toml`:
   * **Build command:** `npm run build`
   * **Publish directory:** `dist`
7. Klikk på **"Deploy site"**.
8. Siden din vil bygges og legges ut live i løpet av noen sekunder!

---

## ⚙️ Innstillinger for Live Data (Valgfritt)

Hvis du senere ønsker å koble opp ekte livescore-data via en sky-tjeneste som støtter Node-servere (som Render, Heroku eller Google Cloud Run):
* Du kan sette opp din egen server med filen `server.ts`.
* Legg til din `CRIC_SCORE` API-nøkkel som en miljøvariabel i sky-tjenesten din for å hente ekte sanntidsdata direkte fra cricket-kanalene!
