Instruktioner til AI agent

1. Arkitektur: routes, controllers, services og repositories. Controlleren håndterer HTTP og statuskoder, servicen indeholder forretningsregler, repository håndterer data.
2. Hold det KISS. Følg clean code og SOLID uden overengineering.
3. Implementér kun det, den aktuelle test kræver. Ingen ekstra features.
4. Du må aldrig ændre eller slette tests.
5. Kode og navne er på engelsk. Brug ES moduler (import og export).
6. app.js eksporterer Express appen uden listen(). Serveren startes fra server.js.
7. Forklar til sidst, hvilke filer du har ændret, og hvorfor.
8. Du må ikke ændre package.json, package-lock.json eller versioner af afhængigheder. Projektet kører Node 24.
