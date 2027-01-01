import { create } from "zustand"

export type AccountEnv = "DEMO" | "LIVE"
export type AccountStatus = "Connected" | "Expired"
export type BotStatus = "Running" | "Paused" | "Draft" | "Testing" | "Stopped" | "Error"

export interface WorkspaceAccount {
  name: string
  id: string
  env: AccountEnv
  balance: number
  equity: number
  status: AccountStatus
  synced: string
}

export interface WorkspaceBot {
  name: string
  instrument: string
  type: string
  timeframe: string
  status: BotStatus
  profitLoss: number
}

interface WorkspaceState {
  accounts: WorkspaceAccount[]
  bots: WorkspaceBot[]
  addAccount: (account: WorkspaceAccount) => void
  renameAccount: (index: number, name: string) => void
  removeAccount: (index: number) => void
  addBot: (bot: WorkspaceBot) => void
  setBotStatus: (index: number, status: BotStatus) => void
  removeBot: (index: number) => void
}

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  accounts: [
    { name: "Practice", id: "DEMO-1001", env: "DEMO", balance: 10000, equity: 10240, status: "Connected", synced: "2 minutes ago" },
    { name: "Main", id: "LIVE-2002", env: "LIVE", balance: 2500, equity: 2462, status: "Expired", synced: "3 days ago" },
  ],
  bots: [
    { name: "RSI pullback", instrument: "EURUSD", type: "Mean reversion", timeframe: "M15", status: "Running", profitLoss: 182 },
    { name: "London breakout", instrument: "GBPUSD", type: "Breakout", timeframe: "H1", status: "Paused", profitLoss: 64 },
    { name: "Gold trend", instrument: "XAUUSD", type: "Trend", timeframe: "H4", status: "Draft", profitLoss: 0 },
    { name: "Index fade", instrument: "US500", type: "Mean reversion", timeframe: "M5", status: "Error", profitLoss: -41 },
  ],
  addAccount: (account) => set((state) => ({ accounts: [...state.accounts, account] })),
  renameAccount: (index, name) => set((state) => ({
    accounts: state.accounts.map((account, accountIndex) => accountIndex === index ? { ...account, name } : account),
  })),
  removeAccount: (index) => set((state) => ({ accounts: state.accounts.filter((_, accountIndex) => accountIndex !== index) })),
  addBot: (bot) => set((state) => ({ bots: [...state.bots, bot] })),
  setBotStatus: (index, status) => set((state) => ({
    bots: state.bots.map((bot, botIndex) => botIndex === index ? { ...bot, status } : bot),
  })),
  removeBot: (index) => set((state) => ({ bots: state.bots.filter((_, botIndex) => botIndex !== index) })),
}))

export const sampleTrades = [
  ["12-21", "EURUSD", "Buy", "1.0832", "1.0861", "0.20", 58, "RSI pullback"],
  ["12-22", "GBPUSD", "Sell", "1.2710", "1.2678", "0.10", 32, "Manual"],
  ["12-22", "XAUUSD", "Buy", "2631.4", "2624.1", "0.05", -36.5, "Manual"],
  ["12-23", "EURUSD", "Buy", "1.0840", "1.0822", "0.20", -36, "RSI pullback"],
  ["12-24", "US500", "Sell", "6012", "5989", "1", 23, "Index fade"],
] as const

export const tradeHeaders = ["Date", "Instrument", "Side", "Entry", "Exit", "Lots", "P/L", "Source"]
