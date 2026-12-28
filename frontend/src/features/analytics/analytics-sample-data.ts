export type AnalyticsChart = "P/L (%)" | "P/L ($)" | "Equity"

export const analyticsSampleData = {
  sourceLabel: "Illustrative sample data for prototype purposes.",
  kpis: {
    totalProfitLoss: 1842.5,
    profitChangePercent: 12.47,
    winRate: 63.8,
    wins: 164,
    losses: 87,
    breakeven: 6,
    trades: 257,
    profitFactor: 1.89,
    maxDrawdown: -5.21,
  },
  outcomeBreakdown: [
    { label: "Winning trades", count: 164, percent: 63.8, type: "winning" },
    { label: "Losing trades", count: 87, percent: 33.9, type: "losing" },
    { label: "Breakeven", count: 6, percent: 2.3, type: "breakeven" },
  ],
  performancePaths: {
    "P/L (%)": {
      line: "M0 175 L25 168 L50 170 L75 155 L100 162 L125 148 L150 152 L175 130 L200 142 L225 124 L250 135 L275 110 L300 118 L325 98 L350 112 L375 92 L400 96 L425 75 L450 85 L475 68 L500 75 L525 60 L550 68 L575 48 L600 56 L625 38 L650 45 L675 28 L700 35 L730 18 L760 12",
      area: "M0 175 L25 168 L50 170 L75 155 L100 162 L125 148 L150 152 L175 130 L200 142 L225 124 L250 135 L275 110 L300 118 L325 98 L350 112 L375 92 L400 96 L425 75 L450 85 L475 68 L500 75 L525 60 L550 68 L575 48 L600 56 L625 38 L650 45 L675 28 L700 35 L730 18 L760 12 L760 200 L0 200Z",
    },
    "P/L ($)": {
      line: "M0 178 L25 170 L50 174 L75 158 L100 165 L125 150 L150 154 L175 134 L200 145 L225 127 L250 139 L275 114 L300 121 L325 101 L350 115 L375 94 L400 99 L425 78 L450 89 L475 70 L500 78 L525 63 L550 70 L575 51 L600 59 L625 40 L650 48 L675 30 L700 38 L730 20 L760 14",
      area: "M0 178 L25 170 L50 174 L75 158 L100 165 L125 150 L150 154 L175 134 L200 145 L225 127 L250 139 L275 114 L300 121 L325 101 L350 115 L375 94 L400 99 L425 78 L450 89 L475 70 L500 78 L525 63 L550 70 L575 51 L600 59 L625 40 L650 48 L675 30 L700 38 L730 20 L760 14 L760 200 L0 200Z",
    },
    Equity: {
      line: "M0 178 C35 174 42 171 75 159 S125 153 150 148 S205 139 225 126 S278 128 300 116 S350 119 375 99 S425 100 450 83 S500 84 525 65 S575 66 600 49 S655 51 675 32 S730 30 760 12",
      area: "M0 178 C35 174 42 171 75 159 S125 153 150 148 S205 139 225 126 S278 128 300 116 S350 119 375 99 S425 100 450 83 S500 84 525 65 S575 66 600 49 S655 51 675 32 S730 30 760 12 L760 200 L0 200Z",
    },
  } satisfies Record<AnalyticsChart, { line: string; area: string }>,
  instruments: [
    { symbol: "XAUUSD", profitLoss: 1204 },
    { symbol: "EURUSD", profitLoss: 427.2 },
    { symbol: "GBPUSD", profitLoss: 186.5 },
    { symbol: "US500", profitLoss: -75.2 },
  ],
  strategies: [
    { name: "Trend Following", trades: 92, winRate: 66.3, profitLoss: 1168.4 },
    { name: "Breakout", trades: 71, winRate: 61.9, profitLoss: 503.7 },
    { name: "Mean Reversion", trades: 61, winRate: 59, profitLoss: 170.4 },
    { name: "Scalping", trades: 33, winRate: 57.6, profitLoss: 0 },
  ],
  timeframes: [
    { label: "M5", percent: 4.2 },
    { label: "M15", percent: 8.7 },
    { label: "H1", percent: 24.8 },
    { label: "H4", percent: 11.3 },
    { label: "D1", percent: 6.1 },
  ],
  recentTrades: [
    { time: "Dec 22, 14:36", instrument: "XAUUSD", strategy: "Trend Following", type: "BUY", entry: "2,041.80", exit: "2,052.30", profitLoss: 315 },
    { time: "Dec 22, 11:17", instrument: "EURUSD", strategy: "Mean Reversion", type: "SELL", entry: "1.0942", exit: "1.0928", profitLoss: 140 },
    { time: "Dec 21, 16:03", instrument: "GBPUSD", strategy: "Breakout", type: "BUY", entry: "1.2670", exit: "1.2698", profitLoss: 168 },
    { time: "Dec 21, 09:41", instrument: "US500", strategy: "Scalping", type: "SELL", entry: "4,812.6", exit: "4,815.4", profitLoss: -56 },
  ],
} as const
