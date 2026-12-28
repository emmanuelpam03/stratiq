export const botStudioSampleData = {
  sourceLabel: "Illustrative market data",
  strategies: [
    {
      name: "Trend Following",
      description: "Trade in the direction of the market trend.",
      symbol: "↗",
    },
    {
      name: "Mean Reversion",
      description: "Buy low and sell high within a range.",
      symbol: "⟳",
    },
    {
      name: "Breakout",
      description: "Trade when price breaks a key level.",
      symbol: "⌁",
    },
    {
      name: "Scalping",
      description: "Capture small price moves quickly.",
      symbol: "ϟ",
    },
    {
      name: "Custom",
      description: "Build your own strategy from scratch.",
      symbol: "☷",
    },
  ],
  preview: {
    totalReturn: 14.27,
    winRate: 63.8,
    profitFactor: 1.72,
    maxDrawdown: 5.21,
  },
} as const

export type BotStudioStrategy = (typeof botStudioSampleData.strategies)[number]["name"]
