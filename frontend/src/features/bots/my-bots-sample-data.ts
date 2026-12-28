export type BotStatus = "Running" | "Paused" | "Draft" | "Testing" | "Stopped" | "Error"

export interface SampleBot {
  name: string
  instrument: string
  strategy: string
  timeframe: string
  status: BotStatus
  profitLoss: number
  lastActivity: string
  account: string
}

export const botStatuses: BotStatus[] = ["Running", "Paused", "Draft", "Testing", "Stopped", "Error"]

export const myBotsSampleData: {
  sourceLabel: string
  bots: SampleBot[]
} = {
  sourceLabel: "Bot states and P/L are simulated. Automated order execution is not connected.",
  bots: [
    {
      name: "RSI pullback",
      instrument: "EURUSD",
      strategy: "Mean reversion",
      timeframe: "M15",
      status: "Running",
      profitLoss: 182,
      account: "Practice",
      lastActivity: "2h ago",
    },
    {
      name: "London breakout",
      instrument: "GBPUSD",
      strategy: "Breakout",
      timeframe: "H1",
      status: "Paused",
      profitLoss: 64,
      account: "Practice",
      lastActivity: "4h ago",
    },
    {
      name: "Gold trend",
      instrument: "XAUUSD",
      strategy: "Trend",
      timeframe: "H4",
      status: "Draft",
      profitLoss: 0,
      account: "Practice",
      lastActivity: "1d ago",
    },
    {
      name: "Index fade",
      instrument: "US500",
      strategy: "Mean reversion",
      timeframe: "M5",
      status: "Error",
      profitLoss: -41,
      account: "Practice",
      lastActivity: "3h ago",
    },
  ],
}
