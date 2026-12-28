export type StrategyChart = "Equity Curve" | "Trades" | "Drawdown"

export const strategyLabSampleData = {
  sourceLabel: "Illustrative backtest results. Past performance does not predict future results.",
  featured: {
    name: "Gold Trend (EMA)",
    type: "Trend Following",
    description: "Trades in the direction of the trend using EMA crossovers with RSI confirmation.",
    instrument: "XAUUSD",
    timeframe: "H1",
    metrics: {
      totalReturn: 24.81,
      winRate: 62.4,
      profitFactor: 1.89,
      maxDrawdown: 6.37,
    },
  },
  chartPaths: {
    "Equity Curve":
      "M4 195 L25 190 L45 196 L65 176 L85 180 L105 155 L125 165 L145 151 L165 157 L185 140 L205 148 L225 123 L245 132 L265 115 L285 122 L305 104 L325 112 L345 93 L365 100 L385 81 L405 90 L425 65 L445 76 L465 55 L485 64 L505 45 L525 58 L545 34 L565 43 L585 22 L605 37 L625 18 L646 12",
    Trades:
      "M4 195 L25 188 L45 181 L65 189 L85 169 L105 174 L125 160 L145 150 L165 158 L185 139 L205 146 L225 126 L245 133 L265 119 L285 111 L305 121 L325 101 L345 105 L365 90 L385 97 L405 74 L425 81 L445 62 L465 70 L485 53 L505 59 L525 43 L545 49 L565 32 L585 39 L605 24 L625 30 L646 15",
    Drawdown:
      "M4 28 L25 39 L45 30 L65 59 L85 48 L105 75 L125 64 L145 93 L165 79 L185 112 L205 98 L225 128 L245 115 L265 151 L285 139 L305 172 L325 157 L345 190 L365 174 L385 203 L405 188 L425 164 L445 176 L465 144 L485 157 L505 125 L525 139 L545 105 L565 117 L585 80 L605 93 L625 57 L646 66",
  } satisfies Record<StrategyChart, string>,
  savedStrategies: [
    {
      name: "Gold Trend (EMA)",
      type: "Trend Following",
      instrument: "XAUUSD",
      timeframe: "H1",
      totalReturn: 24.81,
      winRate: 62.4,
      lastTested: "Dec 22, 2026",
    },
    {
      name: "Mean Reversion RSI",
      type: "Mean Reversion",
      instrument: "EURUSD",
      timeframe: "M15",
      totalReturn: 12.37,
      winRate: 58.7,
      lastTested: "Dec 20, 2026",
    },
    {
      name: "London Breakout",
      type: "Breakout",
      instrument: "GBPUSD",
      timeframe: "H1",
      totalReturn: 18.09,
      winRate: 61.1,
      lastTested: "Dec 18, 2026",
    },
  ],
} as const
