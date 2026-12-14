# Client web · Nus

Client en HTML, CSS i JavaScript vainilla del Projecte 2.

## Estructura

```
client/
├── index.html        Inici: presentació de l'ofici, el taller i el joc
├── cataleg.html      Catàleg amb filtres i zona per arrossegar a la cistella
├── fitxa.html        Fitxa d'un producte (fitxa.html?id=3)
├── cistella.html     Cistella i confirmació de la comanda
├── css/estils.css    Estils comuns (CSS niat segons la jerarquia de l'HTML)
├── js/
│   ├── api.js        Totes les crides al servidor (fetch)
│   ├── comu.js       Cistella a localStorage, comptador i format de preus
│   ├── inici.js
│   ├── cataleg.js
│   ├── fitxa.js
│   └── cistella.js
├── img/              Imatges (productes a img/productes/)
└── mock/             Dades de prova amb la mateixa forma que l'API
```

## Com s'executa

Els fitxers fan servir mòduls de JavaScript i `fetch`, així que **no es poden obrir amb doble clic**: cal un servidor local. El més fàcil és l'extensió **Live Server** de VS Code (botó «Go Live»).

## Dades de prova i servidor

A `js/api.js`:

- `USAR_MOCK = true` → llegeix els fitxers de `mock/` (per treballar sense servidor).
- `USAR_MOCK = false` → crida el servidor de Spring a `API_URL` (`http://localhost:8080/api`).

Si en canviar a `false` surt un error de **CORS** a la consola, el servidor ha de permetre l'origen del client (per exemple `http://127.0.0.1:5500`).
