export const aiIntelligenceSampleData = {
  sourceLabel: "Illustrative sample data. Not a live trading signal.",
  market: {
    symbol: "XAUUSD",
    name: "Gold",
    price: 2048.36,
    changePercent: 0.72,
    updated: "Example snapshot",
    bias: "Bullish Bias",
    analysis:
      "Gold is showing strength after breaking above the recent consolidation zone. Momentum remains positive, with price trading above the 50 EMA, suggesting further upside toward the next resistance.",
    resistance: 2062,
    support: 2035,
    target: 2070,
  },
  tradeIdeas: [
    { symbol: "XAUUSD", side: "BUY", entry: "2,045", target: "2,070", stop: "2,035" },
    { symbol: "EURUSD", side: "BUY", entry: "1.0930", target: "1.0985", stop: "1.0900" },
    { symbol: "GBPUSD", side: "SELL", entry: "1.2680", target: "1.2610", stop: "1.2715" },
  ],
  sentiment: {
    score: 72,
    label: "Bullish",
    instruments: [
      { symbol: "XAUUSD", sentiment: "Bullish" },
      { symbol: "EURUSD", sentiment: "Neutral" },
      { symbol: "GBPUSD", sentiment: "Bearish" },
      { symbol: "US500", sentiment: "Bullish" },
    ],
  },
  prompts: [
    "Analyse XAUUSD",
    "Suggest a strategy for gold",
    "Why is gold moving today?",
  ],
} as const
