export type NotificationSeverity = "Critical" | "Warning" | "Info"

export interface AppNotification {
  id: string
  severity: NotificationSeverity
  event: string
  related: string
  when: string
  unread: boolean
}

export const notificationSampleData: { notifications: AppNotification[] } = {
  notifications: [
    { id: "connection-expired", severity: "Critical", event: "Connection expired", related: "Main (LIVE)", when: "1h ago", unread: true },
    { id: "sync-failed", severity: "Critical", event: "System alert: sync failed", related: "Index fade", when: "2h ago", unread: true },
    { id: "risk-threshold", severity: "Warning", event: "Risk threshold reached", related: "Practice", when: "3h ago", unread: true },
    { id: "disconnected", severity: "Warning", event: "Account disconnected", related: "Main (LIVE)", when: "1d ago", unread: true },
    { id: "bot-started", severity: "Info", event: "Bot started", related: "RSI pullback", when: "1d ago", unread: true },
    { id: "bot-stopped", severity: "Info", event: "Bot stopped", related: "Index fade", when: "1d ago", unread: true },
    { id: "trade-executed", severity: "Info", event: "Trade executed (simulated)", related: "RSI pullback", when: "2d ago", unread: true },
    { id: "backtest", severity: "Info", event: "Backtest completed", related: "Gold trend", when: "2d ago", unread: true },
    { id: "ai-analysis", severity: "Info", event: "AI analysis completed", related: "Practice", when: "3d ago", unread: true },
  ],
}
