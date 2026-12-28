export type PerformancePeriod = "7D" | "30D" | "90D"

export interface PerformancePoint {
  label: string
  value: number
}

export const dashboardSampleData = {
  sourceLabel: "Illustrative sample data",
  summary: {
    portfolioValue: 12_480.65,
    monthlyChange: 4.82,
    totalProfitLoss: 846.2,
    weeklyChange: 2.14,
    activeBots: 3,
    totalBots: 5,
    pausedBots: 2,
    winRate: 68.4,
    winRateChange: 3.2,
  },
  performance: {
    "7D": [
      { label: "Mon", value: 12_206 },
      { label: "Tue", value: 12_258 },
      { label: "Wed", value: 12_230 },
      { label: "Thu", value: 12_332 },
      { label: "Fri", value: 12_306 },
      { label: "Sat", value: 12_405 },
      { label: "Sun", value: 12_480.65 },
    ],
    "30D": [
      { label: "1", value: 11_910 },
      { label: "4", value: 11_948 },
      { label: "7", value: 11_880 },
      { label: "10", value: 12_064 },
      { label: "13", value: 12_021 },
      { label: "16", value: 12_203 },
      { label: "19", value: 12_150 },
      { label: "22", value: 12_352 },
      { label: "25", value: 12_300 },
      { label: "28", value: 12_480.65 },
    ],
    "90D": [
      { label: "W1", value: 11_460 },
      { label: "W2", value: 11_520 },
      { label: "W3", value: 11_470 },
      { label: "W4", value: 11_730 },
      { label: "W5", value: 11_680 },
      { label: "W6", value: 11_930 },
      { label: "W7", value: 11_870 },
      { label: "W8", value: 12_080 },
      { label: "W9", value: 12_010 },
      { label: "W10", value: 12_250 },
      { label: "W11", value: 12_170 },
      { label: "W12", value: 12_480.65 },
    ],
  } satisfies Record<PerformancePeriod, PerformancePoint[]>,
  bots: [
    {
      name: "Gold Trend Rider",
      instrument: "XAUUSD",
      strategy: "Trend following",
      status: "Running",
    },
    {
      name: "London Breakout",
      instrument: "EURUSD",
      strategy: "Breakout",
      status: "Running",
    },
    {
      name: "Mean Reversion Pro",
      instrument: "GBPUSD",
      strategy: "Mean reversion",
      status: "Paused",
    },
  ] as const,
  activity: [
    { bot: "Gold Trend Rider", instrument: "XAUUSD", type: "Buy", date: "Today, 14:32", result: 42.8 },
    { bot: "London Breakout", instrument: "EURUSD", type: "Sell", date: "Today, 11:08", result: 18.25 },
    { bot: "Gold Trend Rider", instrument: "XAUUSD", type: "Buy", date: "Yesterday", result: -12.4 },
    { bot: "Mean Reversion Pro", instrument: "GBPUSD", type: "Sell", date: "Yesterday", result: 31.6 },
  ] as const,
  risk: {
    dailyLoss: 42,
    dailyLossLimit: 150,
    openPositions: 4,
    maxOpenPositions: 8,
    exposurePercent: 32,
    accountConnection: "Connected",
  },
} as const
