# Crypto API

Kleine REST API voor cryptocurrency-prijzen met externe data van **CoinGecko**, inclusief CRUD-functionaliteit en Test Driven Development (TDD).

---

## 🚀 Functionaliteit

* **GET /crypto** → lijst van populaire coins
* **GET /crypto/{symbol}** → gegevens van één coin
* **POST /crypto** → coin toevoegen aan watchlist
* **PUT /crypto/{symbol}** → coin in watchlist aanpassen
* **DELETE /crypto/{symbol}** → coin uit watchlist verwijderen
* **GET /** → redirect naar `/crypto`

Voorbeeld response:

```json
[
  {"symbol": "BTC", "name": "Bitcoin", "price": 27000, "change": 2.3},
  {"symbol": "ETH", "name": "Ethereum", "price": 1800, "change": -1.2}
]
```

---

## 🛠️ Technologieën

* Node.js (ES Modules)
* Express
* Axios
* CoinGecko API
* Jest + Supertest (TDD)

---

## 📁 Projectstructuur

```
crypto-api/
├── src/
│   ├── app.js
│   ├── cryptoService.js
│   └── watchlist.js
├── tests/
│   └── crypto.test.js
├── package.json
├── jest.config.js
└── README.md
```

---

## ⚙️ Installatie

### Vereisten

* Node.js (LTS of nieuwer)
* npm

### Installeren

```bash
npm install
```

---

## ▶️ API starten

```bash
npm start
```

De API draait nu op:

```
http://localhost:3000
```

Ga je naar `http://localhost:3000`, dan word je automatisch doorgestuurd naar:

```
/crypto
```

---

## 🧪 Tests (TDD)

De API is test-driven ontwikkeld met Jest en Supertest.

Tests uitvoeren:

```bash
npm test
```

---

## 🔍 API testen met curl

### Alle coins

```bash
curl http://localhost:3000/crypto
```

### Eén coin

```bash
curl http://localhost:3000/crypto/BTC
```

### Coin toevoegen aan watchlist

```bash
curl -X POST http://localhost:3000/crypto \
  -H "Content-Type: application/json" \
  -d '{"symbol":"ADA","name":"Cardano","price":0.5}'
```

### Coin aanpassen

```bash
curl -X PUT http://localhost:3000/crypto/ADA \
  -H "Content-Type: application/json" \
  -d '{"price":0.6}'
```

### Coin verwijderen

```bash
curl -X DELETE http://localhost:3000/crypto/ADA
```

---

## 📌 Opmerkingen

* Watchlist wordt **in-memory** opgeslagen (geen database)
* CoinGecko API kan rate-limits hebben
* Geschikt voor schoolprojecten / demonstratie REST & TDD

---

## 📚 Mogelijke uitbreidingen

* Database (SQLite / MongoDB)
* Swagger / OpenAPI documentatie
* Authenticatie (JWT)
* Docker support
* ASP.NET Core variant

---

## 👨‍💻 Auteur

Gemaakt voor educatieve doeleinden (REST API + TDD).
