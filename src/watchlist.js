const watchlist = new Map();

export function addCoin(coin) {
  watchlist.set(coin.symbol, coin);
  return coin;
}

export function updateCoin(symbol, data) {
  if (!watchlist.has(symbol)) return null;
  const updated = { ...watchlist.get(symbol), ...data };
  watchlist.set(symbol, updated);
  return updated;
}

export function removeCoin(symbol) {
  return watchlist.delete(symbol);
}

export function getWatchlist() {
  return Array.from(watchlist.values());
}
