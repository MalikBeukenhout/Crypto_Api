import express from "express";
import {
  getPopularCoins,
  getCoinBySymbol
} from "./cryptoService.js";
import {
  addCoin,
  updateCoin,
  removeCoin,
  getWatchlist
} from "./watchlist.js";

const app = express();
app.use(express.json());

/**
 * Redirect root (/) → /crypto
 */
app.get("/", (req, res) => {
  res.redirect("/crypto");
});

/**
 * GET /crypto
 */
app.get("/crypto", async (req, res) => {
  const coins = await getPopularCoins();
  res.json(coins);
});

/**
 * GET /crypto/:symbol
 */
app.get("/crypto/:symbol", async (req, res) => {
  const coin = await getCoinBySymbol(req.params.symbol);
  if (!coin) {
    return res.status(404).json({ error: "Coin not found" });
  }
  res.json(coin);
});

/**
 * POST /crypto
 */
app.post("/crypto", (req, res) => {
  const coin = addCoin(req.body);
  res.status(201).json(coin);
});

/**
 * PUT /crypto/:symbol
 */
app.put("/crypto/:symbol", (req, res) => {
  const updated = updateCoin(req.params.symbol, req.body);
  if (!updated) {
    return res.status(404).json({ error: "Not in watchlist" });
  }
  res.json(updated);
});

/**
 * DELETE /crypto/:symbol
 */
app.delete("/crypto/:symbol", (req, res) => {
  const removed = removeCoin(req.params.symbol);
  if (!removed) {
    return res.status(404).json({ error: "Not found" });
  }
  res.status(204).end();
});

/**
 * GET /watchlist
 */
app.get("/watchlist", (req, res) => {
  res.json(getWatchlist());
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});

export default app;
