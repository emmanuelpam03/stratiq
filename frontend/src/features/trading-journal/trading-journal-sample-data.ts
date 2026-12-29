export interface JournalTrade {
  id: string
  date: string
  time: string
  instrument: string
  strategy: string
  type: "BUY" | "SELL"
  entry: string
  exit: string
  profitLoss: number
  tag: string
  note: string
}

export interface JournalNote {
  id: string
  date: string
  text: string
}

export const tradingJournalSampleData = {
  sourceLabel: "Illustrative sample data for prototype purposes.",
  kpis: {
    totalProfitLoss: 1842.5,
    profitChangePercent: 12.47,
    winRate: 63.8,
    wins: 164,
    losses: 87,
    averageWin: 112.48,
    averageLoss: -64.27,
    totalTrades: 257,
  },
  calendarMarkers: {
    "2026-12-01": "win",
    "2026-12-03": "win",
    "2026-12-05": "win",
    "2026-12-08": "win",
    "2026-12-10": "win",
    "2026-12-11": "loss",
    "2026-12-14": "win",
    "2026-12-15": "win",
    "2026-12-16": "loss",
    "2026-12-18": "win",
    "2026-12-21": "win",
    "2026-12-22": "win",
  } as Record<string, "win" | "loss">,
  trades: [
    {
      id: "sample-1",
      date: "2026-12-22",
      time: "14:36",
      instrument: "XAUUSD",
      strategy: "Trend Following",
      type: "BUY",
      entry: "2,041.80",
      exit: "2,052.30",
      profitLoss: 315,
      tag: "Trend",
      note: "Followed the plan and respected risk.",
    },
    {
      id: "sample-2",
      date: "2026-12-22",
      time: "11:17",
      instrument: "EURUSD",
      strategy: "Mean Reversion",
      type: "SELL",
      entry: "1.0942",
      exit: "1.0928",
      profitLoss: 140,
      tag: "Reversal",
      note: "Waited for confirmation before entry.",
    },
    {
      id: "sample-3",
      date: "2026-12-22",
      time: "09:02",
      instrument: "GBPUSD",
      strategy: "Breakout",
      type: "BUY",
      entry: "1.2670",
      exit: "1.2698",
      profitLoss: 168,
      tag: "Breakout",
      note: "Clean breakout setup.",
    },
    {
      id: "sample-4",
      date: "2026-12-22",
      time: "07:41",
      instrument: "US500",
      strategy: "Scalping",
      type: "SELL",
      entry: "4,812.6",
      exit: "4,815.4",
      profitLoss: -56,
      tag: "Scalp",
      note: "Entry was early; review timing.",
    },
  ] satisfies JournalTrade[],
  performancePaths: {
    "Cumulative P/L":
      "M0 150 L20 145 L40 150 L60 133 L80 140 L100 120 L120 126 L140 115 L160 122 L180 98 L200 107 L220 88 L240 97 L260 75 L280 88 L300 67 L320 74 L340 54 L360 63 L380 44 L400 51 L420 30 L440 39 L460 17 L480 12",
    "Daily P/L":
      "M0 120 L20 150 L40 132 L60 110 L80 145 L100 105 L120 125 L140 88 L160 140 L180 118 L200 95 L220 137 L240 84 L260 116 L280 73 L300 130 L320 96 L340 65 L360 118 L380 82 L400 56 L420 104 L440 48 L460 31 L480 12",
    "Trade Count":
      "M0 160 L20 154 L40 151 L60 145 L80 138 L100 133 L120 126 L140 121 L160 115 L180 109 L200 101 L220 95 L240 88 L260 82 L280 74 L300 67 L320 60 L340 53 L360 45 L380 39 L400 32 L420 26 L440 19 L460 15 L480 10",
  },
  tradeTags: [
    { label: "Trend", percent: 38.1, count: 98, color: "var(--stratiq-accent)" },
    { label: "Reversal", percent: 21.8, count: 56, color: "var(--stratiq-amber)" },
    { label: "Breakout", percent: 17.1, count: 44, color: "var(--stratiq-green)" },
    { label: "Scalp", percent: 12.8, count: 33, color: "var(--stratiq-red)" },
    { label: "Other", percent: 10.1, count: 26, color: "var(--stratiq-subtle)" },
  ],
  notes: [
    {
      id: "note-1",
      date: "Dec 22, 2026",
      text: "Good execution today. Followed the plan and managed risk well.",
    },
    {
      id: "note-2",
      date: "Dec 18, 2026",
      text: "Avoided overtrading. Waited for high-probability setups, which paid off.",
    },
  ] satisfies JournalNote[],
} as const
