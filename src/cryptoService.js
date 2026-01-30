import axios from "axios";

const COINS = ["bitcoin", "ethereum"];

export async function getPopularCoins() {
  const { data } = await axios.get(
    "https://api.coingecko.com/api/v3/coins/markets",
    {
      params: {
        vs_currency: "usd",
        ids: COINS.join(","),
      },
    }
  );

  return data.map(c => ({
    symbol: c.symbol.toUpperCase(),
    name: c.name,
    price: c.current_price,
    change: c.price_change_percentage_24h
  }));
}

export async function getCoinBySymbol(symbol) {
  const coins = await getPopularCoins();
  return coins.find(c => c.symbol === symbol.toUpperCase());
}
