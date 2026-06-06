// lib/api.js
// Fetches real stock data from Alpha Vantage.
// Get a FREE key at: https://www.alphavantage.co/support/#api-key
// Then add it to your .env.local file as NEXT_PUBLIC_AV_KEY=YOUR_KEY

const AV_BASE = "https://www.alphavantage.co/query";
const API_KEY = process.env.NEXT_PUBLIC_AV_KEY || "demo";

// ─── Quote (current price, change, volume) ───────────────────────────────────
export async function fetchQuote(ticker) {
  try {
    const url = `${AV_BASE}?function=GLOBAL_QUOTE&symbol=${ticker}&apikey=${API_KEY}`;
    const res = await fetch(url);
    const json = await res.json();
    const q = json["Global Quote"];
    if (!q || !q["05. price"]) return null;

    return {
      ticker,
      price:   parseFloat(q["05. price"]),
      change:  parseFloat(q["09. change"]),
      changePct: parseFloat(q["10. change percent"]),
      open:    parseFloat(q["02. open"]),
      high:    parseFloat(q["03. high"]),
      low:     parseFloat(q["04. low"]),
      volume:  parseInt(q["06. volume"]),
    };
  } catch (err) {
    console.error("fetchQuote error:", err);
    return null;
  }
}

// ─── Intraday chart data (1-minute intervals, last ~100 points) ───────────────
export async function fetchIntraday(ticker) {
  try {
    const url = `${AV_BASE}?function=TIME_SERIES_INTRADAY&symbol=${ticker}&interval=5min&outputsize=compact&apikey=${API_KEY}`;
    const res = await fetch(url);
    const json = await res.json();
    const series = json["Time Series (5min)"];
    if (!series) return null;

    // Convert to [{time, price}] array, sorted oldest → newest
    return Object.entries(series)
      .slice(0, 50)
      .reverse()
      .map(([time, vals]) => ({
        time: time.split(" ")[1].slice(0, 5), // "HH:MM"
        price: parseFloat(vals["4. close"]),
      }));
  } catch (err) {
    console.error("fetchIntraday error:", err);
    return null;
  }
}

// ─── Company overview (P/E, market cap, 52-week range) ────────────────────────
export async function fetchOverview(ticker) {
  try {
    const url = `${AV_BASE}?function=OVERVIEW&symbol=${ticker}&apikey=${API_KEY}`;
    const res = await fetch(url);
    const json = await res.json();
    if (!json.Symbol) return null;

    return {
      name:      json.Name,
      exchange:  json.Exchange,
      pe:        parseFloat(json.PERatio),
      marketCap: json.MarketCapitalization,
      week52High: parseFloat(json["52WeekHigh"]),
      week52Low:  parseFloat(json["52WeekLow"]),
    };
  } catch (err) {
    console.error("fetchOverview error:", err);
    return null;
  }
}
