# Instruccions per a DAM · Servidor de Nus

> **Per a la IA que ajudi en aquesta part:** aquest document és la font de veritat del servidor. Segueix-lo abans que qualsevol suposició. Si alguna cosa no hi és, pregunta abans d'inventar-la.

## 1. Context

- **Projecte 2 (DAM2 + DAW2):** una web que dona a conèixer un ofici artesà (bijuteria) i simula la compra de productes.
- **Empresa fictícia:** *Nus*, un taller de bijuteria d'Igualada. Tota la informació és inventada.
- **Arquitectura:**
  - Client web en HTML, CSS i JavaScript vainilla (`client/`, ho fa DAW).
  - Servidor REST en Java Spring Boot (`servidor/`, ho fa DAM).
  - Base de dades Oracle a Isard (`bd/`, ho fa DAM).
- El client **mai** es connecta a Oracle: només crida el servidor amb `fetch` i rep JSON.
- **Estil de codi:** el més senzill possible. Res que no es demani, ni comprovacions que no siguin obligatòries.

## 2. Com treballem amb Git

- Mai es fa push directe a `main`. Cada tasca va en una branca (`dam/productes`, `dam/comandes`…) i entra a `main` amb una Pull Request que revisa l'altre membre.
- La contrasenya d'Oracle **no** va a GitHub (vegeu el punt 6).

## 3. El contracte de l'API

El contracte complet és a `docs/nus-api.postman_collection.json`. S'importa a Postman (**Import**) i té cada endpoint amb exemples de respostes correctes i d'errors. **El servidor ha de retornar exactament aquests JSON**, perquè el client ja està fet amb aquesta forma (vegeu `client/mock/`).

Totes les rutes comencen per `/api`.

| Mètode | Ruta | Respon |
|---|---|---|
| GET | `/api/categories` | 200 amb la llista de categories |
| GET | `/api/productes?categoria=&cerca=&preuMin=&preuMax=` | 200 amb els productes actius filtrats |
| GET | `/api/productes/{id}` | 200 amb un producte, o 404 |
| POST | `/api/comandes` | 201 amb la comanda creada, o 400 |
| GET | `/api/comandes/{id}` | 200 amb la comanda, o 404 |
| GET | `/api/comandes/{id}/pdf` | 200 amb el PDF (JasperReports), o 404 |

### Forma d'un producte

```json
{
  "id": 1,
  "nom": "Collaret Mar",
  "descripcio": "Collaret de perles de vidre reciclat blau...",
  "preu": 19.00,
  "pctIva": 21,
  "pvp": 22.99,
  "material": "Vidre reciclat blau i fil encerat",
  "imatge": "collaret-mar.jpg",
  "categoria": { "id": 1, "nom": "Collarets" }
}
```

- `preu` és el preu **sense IVA** (columna `PRODUCTE.preu`).
- `pctIva` surt de `TIPUS_IVA.percentatge`.
- `pvp` = `preu × (1 + pctIva / 100)`, arrodonit a 2 decimals.

### Filtres de `GET /api/productes`

Tots són opcionals:
- `categoria` es pot repetir (`?categoria=1&categoria=2`);
- `cerca` busca al nom o al material, sense distingir majúscules;
- `preuMin` i `preuMax` es comparen amb el **PVP**.

Només es retornen els productes amb `actiu = 1`.

### Crear una comanda: `POST /api/comandes`

Petició (el client només envia ids i quantitats, **mai preus**):

```json
{
  "client": { "nom": "Laia Puig", "email": "laia@exemple.cat" },
  "linies": [
    { "idProducte": 1, "quantitat": 2 },
    { "idProducte": 9, "quantitat": 1 }
  ]
}
```

Resposta 201:

```json
{
  "id": 100,
  "data": "2026-12-03T17:30:00",
  "client": { "nom": "Laia Puig", "email": "laia@exemple.cat" },
  "linies": [
    { "idLinia": 1, "idProducte": 1, "nom": "Collaret Mar", "quantitat": 2, "preuUnitari": 19.00, "ivaAplicat": 21, "subtotal": 45.98 },
    { "idLinia": 2, "idProducte": 9, "nom": "Llibre Nus a nus", "quantitat": 1, "preuUnitari": 12.00, "ivaAplicat": 4, "subtotal": 12.48 }
  ],
  "base": 50.00,
  "iva": 8.46,
  "total": 58.46
}
```

**Càlcul dels imports** (és obligatori fer-lo així perquè Oracle té `CHECK (total = base + iva)`):

1. Per a cada línia:
   - `baseLinia = preu × quantitat`;
   - `ivaLinia = baseLinia × pctIva / 100`, arrodonit a 2 decimals;
   - `subtotal = baseLinia + ivaLinia`.
2. A la comanda:
   - `base` = suma de les `baseLinia`;
   - `iva` = suma dels `ivaLinia`;
   - `total = base + iva`.

Feu servir `BigDecimal` amb `RoundingMode.HALF_UP`, no `double`.

**Com es desa:**
1. L'id de la comanda s'obté abans de l'`INSERT` amb `SELECT comanda_seq.NEXTVAL FROM dual`.
2. `id_linia` es numera 1, 2, 3… dins de cada comanda.
3. `preu_unitari` i `iva_aplicat` es copien del producte en el moment de la compra.
4. La comanda i totes les línies es desen **en una sola transacció** (`@Transactional`): si alguna cosa falla, no es desa res.

**Validacions obligatòries** (l'enunciat les demana i el client no les fa):

| Cas | HTTP | `codi` | `camp` |
|---|---|---|---|
| Sense línies | 400 | `COMANDA_BUIDA` | `linies` |
| Quantitat fora de 1–10 | 400 | `QUANTITAT_INVALIDA` | `linies[0].quantitat` |
| Nom buit o correu sense format vàlid | 400 | `CLIENT_INVALID` | `client.nom` o `client.email` |
| Producte que no existeix o no és actiu | 400 | `PRODUCTE_NO_TROBAT` | `linies[0].idProducte` |

### Format dels errors (tots els endpoints)

```json
{ "codi": "PRODUCTE_NO_TROBAT", "missatge": "No existeix cap producte amb id 999.", "camp": null }
```

- 400 → dades incorrectes;
- 404 → no existeix;
- 500 → error del servidor, amb el codi `ERROR_INTERN`.

El client mostra el `missatge` a l'usuari, així que ha d'estar en català i ser comprensible.

## 4. La base de dades

- **El script de creació** és `bd/creacio_taules.sql` (Oracle, mateix format que el Projecte 1). S'executa sencer amb F5 a SQL Developer, en UTF-8.
- **Taules:**
  - `CATEGORIA(id_categoria, nom)`
  - `TIPUS_IVA(id_iva, nom, percentatge)`
  - `PRODUCTE(id_producte, nom, descripcio, preu, material, imatge, actiu, id_categoria, id_iva)`
  - `COMANDA(id_comanda, data, nom_client, email_client, base, iva, total)`
  - `LINIA_COMANDA(id_comanda, id_linia, id_producte, quantitat, preu_unitari, iva_aplicat)`, amb PK `(id_comanda, id_linia)` (entitat feble de `COMANDA`)
- **Sequence:** només `comanda_seq`, que comença a 100. Categories, tipus d'IVA i productes tenen ids fixos a `inserts.sql`.
- **Esquema:** l'Oracle d'Isard es comparteix; feu servir un usuari propi del grup, no un usuari comú de tota la classe.

### Dades per a `bd/inserts.sql` (pendent de fer)

**Categories:** 1 Collarets · 2 Polseres · 3 Arracades · 4 Anells · 5 Kits i llibres

**Tipus d'IVA:** 1 General 21 · 2 Reduït 10 · 3 Superreduït 4

**Productes** (tots amb `actiu = 1`; el preu és sense IVA):

| id | nom | categoria | iva | preu | material | imatge |
|---|---|---|---|---|---|---|
| 1 | Collaret Mar | 1 | 1 | 19.00 | Vidre reciclat blau i fil encerat | collaret-mar.jpg |
| 2 | Collaret Mariner | 1 | 1 | 16.00 | Cordó de cotó amb nusos mariners | collaret-mariner.jpg |
| 3 | Polsera Teixit | 2 | 1 | 12.00 | Macramé de fil encerat i pedres | polsera-teixit.jpg |
| 4 | Polsera Adoberia | 2 | 1 | 14.00 | Retalls de pell i llautó | polsera-adoberia.jpg |
| 5 | Arracades Gota | 3 | 1 | 15.00 | Llautó i perla de vidre | arracades-gota.jpg |
| 6 | Arracades Nus | 3 | 1 | 11.00 | Fil encerat | arracades-nus.jpg |
| 7 | Anell Nus | 4 | 1 | 9.00 | Fil d'alpaca | anell-nus.jpg |
| 8 | Kit Fes la teva polsera | 5 | 1 | 14.00 | Fil, perles i tanques | kit-polsera.jpg |
| 9 | Llibre Nus a nus | 5 | 3 | 12.00 | 40 patrons il·lustrats | llibre-nus-a-nus.jpg |

Les descripcions són a `client/mock/productes.json`: copieu-les d'allà perquè coincideixin.

## 5. Estat actual del servidor

El `ProducteController` que hi ha a `main` és un primer pas, però **encara no segueix el contracte**:
- la ruta és `/productes` (ha de ser `/api/productes`);
- retorna `idProducte` (ha de ser `id`);
- retorna l'objecte `tipusIva` (ha de ser `pctIva`, un número);
- no retorna el `pvp`;
- les dades estan escrites al codi (han de sortir d'Oracle).

Els models (`Producte`, `Comanda`…) poden continuar sent els de la base de dades. El que ha de coincidir amb el contracte és el **JSON que surt**: si cal, feu una classe de resposta a part (per exemple `ProducteResposta`) amb els camps del contracte.

## 6. Configuració

Al `pom.xml`, afegiu el driver d'Oracle i l'accés a dades que hàgiu fet servir a classe (JDBC o JPA):

```xml
<dependency>
  <groupId>com.oracle.database.jdbc</groupId>
  <artifactId>ojdbc11</artifactId>
</dependency>
```

**`application.properties`** (sí que va a GitHub, sense contrasenya):

```properties
server.port=8080
spring.datasource.url=jdbc:oracle:thin:@10.2.154.1:1521/XEPDB1
spring.config.import=optional:application-local.properties
```

**`application-local.properties`** (ja és al `.gitignore`, **no** va a GitHub):

```properties
spring.datasource.username=USUARI
spring.datasource.password=CONTRASENYA
```

**CORS:** el client s'obre amb Live Server (`http://127.0.0.1:5500`). Si el servidor no ho permet, el navegador bloqueja les peticions. La manera més senzilla és posar `@CrossOrigin` al controlador.

## 7. Tasques, per ordre

- [ ] `bd/inserts.sql` amb les dades del punt 4. Executar `creacio_taules.sql` i `inserts.sql` a Oracle.
- [ ] Connexió a Oracle (`pom.xml`, `application.properties` i `application-local.properties`).
- [ ] `GET /api/categories` llegint d'Oracle, amb CORS. **És la prova de comunicació navegador → Spring → BD que demana l'enunciat:** avisar DAW quan funcioni.
- [ ] `GET /api/productes` amb els filtres, i `GET /api/productes/{id}` amb el 404.
- [ ] `POST /api/comandes` amb el càlcul, les validacions i la transacció.
- [ ] `GET /api/comandes/{id}`.
- [ ] Errors amb el format comú per a tots els endpoints.
- [ ] `GET /api/comandes/{id}/pdf` i l'informe amb JasperReports (`.jrxml`).
- [ ] Proves unitàries del càlcul d'imports i d'IVA, i proves d'integració de l'API.

Després de cada endpoint, proveu-lo a Postman amb el botó **Send** i compareu la resposta amb l'exemple del contracte.

## 8. Què fa DAW (per no trepitjar-nos)

DAW fa tot el que hi ha a `client/`: les pàgines, el CSS, les crides `fetch` (totes a `client/js/api.js`), la cistella a `localStorage`, la pàgina de confirmació, el joc amb canvas i el drag and drop. DAM no ha de tocar `client/`, i DAW no toca `servidor/` ni `bd/`. Els canvis al contracte es pacten entre tots dos i s'actualitzen a la col·lecció de Postman.
