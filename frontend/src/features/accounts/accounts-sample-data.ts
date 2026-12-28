export interface SampleTradingAccount {
  id: string
  name: string
  environment: "Demo" | "Live"
  broker: string
  accountId: string
  currency: string
  balance: number
  equity: number
  equityChange: number
  status: "Connected" | "Authorisation expired"
  synced: string
}

export const accountSampleData: {
  sourceLabel: string
  accounts: SampleTradingAccount[]
} = {
  sourceLabel: "Illustrative sample account data — not connected to a broker",
  accounts: [
    {
      id: "practice",
      name: "Practice",
      environment: "Demo",
      broker: "cTrader",
      accountId: "DEMO-1001",
      currency: "USD",
      balance: 10_000,
      equity: 10_240,
      equityChange: 2.4,
      status: "Connected",
      synced: "2 minutes ago",
    },
    {
      id: "main",
      name: "Main",
      environment: "Live",
      broker: "cTrader",
      accountId: "LIVE-2002",
      currency: "USD",
      balance: 2_500,
      equity: 2_462,
      equityChange: -1.52,
      status: "Authorisation expired",
      synced: "3 days ago",
    },
  ],
}
