export type NotificationCategory = "Trading" | "Bots" | "Accounts" | "System"
export type NotificationTone = "success" | "warning" | "danger" | "neutral"
export type NotificationIcon = "trade" | "pause" | "alert" | "check" | "sync" | "settings" | "insight" | "account"

export interface AppNotification {
  id: string
  category: NotificationCategory
  tone: NotificationTone
  icon: NotificationIcon
  title: string
  description: string
  timeLabel: string
  sortOrder: number
  unread: boolean
}

export const notificationSampleData: {
  sourceLabel: string
  todayCount: number
  notifications: AppNotification[]
} = {
  sourceLabel: "These notifications are illustrative examples, not live account or trading events.",
  todayCount: 4,
  notifications: [
    {
      id: "trade-closed",
      category: "Trading",
      tone: "success",
      icon: "trade",
      title: "Trade closed — XAUUSD",
      description: "Your Gold Trend Rider bot closed a BUY position on XAUUSD. Recorded result: +$315.00.",
      timeLabel: "12 minutes ago",
      sortOrder: 8,
      unread: true,
    },
    {
      id: "bot-paused",
      category: "Bots",
      tone: "warning",
      icon: "pause",
      title: "Bot paused — London Breakout",
      description: "Your bot was paused after reaching its configured daily loss threshold. Review its risk settings before resuming.",
      timeLabel: "48 minutes ago",
      sortOrder: 7,
      unread: true,
    },
    {
      id: "account-expired",
      category: "Accounts",
      tone: "danger",
      icon: "alert",
      title: "Account authorisation expired",
      description: "Your Main cTrader account needs to be reauthorised to resume synchronisation.",
      timeLabel: "2 hours ago",
      sortOrder: 6,
      unread: true,
    },
    {
      id: "target-reached",
      category: "Trading",
      tone: "success",
      icon: "check",
      title: "Trade target reached — EURUSD",
      description: "A simulated EURUSD trade reached its configured take-profit level. Recorded result: +$140.00.",
      timeLabel: "4 hours ago",
      sortOrder: 5,
      unread: false,
    },
    {
      id: "sync-complete",
      category: "System",
      tone: "neutral",
      icon: "sync",
      title: "Account synchronisation completed",
      description: "Your Practice cTrader account data was synchronised successfully.",
      timeLabel: "Today, 09:14",
      sortOrder: 4,
      unread: false,
    },
    {
      id: "config-review",
      category: "Bots",
      tone: "warning",
      icon: "settings",
      title: "Bot configuration needs review",
      description: "Your Gold Trend Rider draft has unsaved configuration changes.",
      timeLabel: "Yesterday",
      sortOrder: 3,
      unread: false,
    },
    {
      id: "ai-insights",
      category: "System",
      tone: "neutral",
      icon: "insight",
      title: "New AI market insights available",
      description: "New market analysis summaries are available for the instruments on your watchlist.",
      timeLabel: "Yesterday",
      sortOrder: 2,
      unread: false,
    },
    {
      id: "account-connected",
      category: "Accounts",
      tone: "success",
      icon: "account",
      title: "Trading account connected",
      description: "Your Practice cTrader account was connected successfully.",
      timeLabel: "Dec 20, 2026",
      sortOrder: 1,
      unread: false,
    },
  ],
}
