export const helpTopics = [
  {
    title: "Getting Started",
    description: "Set up your workspace, connect an account and learn your way around STRATIQ.",
    icon: "start",
    keywords: "onboarding setup connect cTrader dashboard workspace",
  },
  {
    title: "Bots & Strategies",
    description: "Build strategies, configure rules, understand backtests and manage your bots.",
    icon: "bots",
    keywords: "create rules risk backtest strategies configure",
  },
  {
    title: "Accounts & Connections",
    description: "Connect or re-authorise cTrader and troubleshoot account synchronisation.",
    icon: "accounts",
    keywords: "cTrader sync reconnect authorise broker",
  },
  {
    title: "Trading & Risk",
    description: "Understand trading data, risk controls and what the platform currently supports.",
    icon: "risk",
    keywords: "trading risk controls market loss limit",
  },
  {
    title: "Billing & Account",
    description: "Manage your profile, security preferences and subscription information.",
    icon: "billing",
    keywords: "billing subscription plan profile security",
  },
  {
    title: "AI & Intelligence",
    description: "Learn how AI insights work and how to review ideas before using them.",
    icon: "ai",
    keywords: "AI intelligence trade ideas assistant generated strategies",
  },
] as const

export const helpArticles = [
  {
    title: "How to connect your cTrader account",
    readTime: "4 min read",
    keywords: "getting started accounts connections cTrader broker authorise",
    faqId: "integration",
  },
  {
    title: "Creating your first trading bot",
    readTime: "6 min read",
    keywords: "bots strategies create rules trading",
    faqId: "execution",
  },
  {
    title: "How strategy backtesting works",
    readTime: "5 min read",
    keywords: "strategy backtesting results historical bots",
    faqId: "backtests",
  },
  {
    title: "Understanding risk settings",
    readTime: "4 min read",
    keywords: "risk settings stop loss exposure trading",
    faqId: "risk-limits",
  },
  {
    title: "Understanding AI-generated trade ideas",
    readTime: "3 min read",
    keywords: "AI generated trade ideas intelligence strategies",
    faqId: "ai-trading",
  },
  {
    title: "Troubleshooting account synchronisation",
    readTime: "4 min read",
    keywords: "troubleshooting account synchronisation sync cTrader",
    faqId: "sync",
  },
] as const

export const helpFaqs = [
  {
    id: "broker",
    question: "Is STRATIQ a broker?",
    answer: "No. STRATIQ is a software platform, not a broker, custodian or exchange. Your funds remain with your broker; STRATIQ does not hold client deposits.",
    keywords: "broker funds custodian exchange deposits",
  },
  {
    id: "execution",
    question: "Can STRATIQ execute trades right now?",
    answer: "The initial product milestone focuses on connecting and viewing supported cTrader account information. Live order execution is not part of this initial milestone.",
    keywords: "execute trades trading bot order live",
  },
  {
    id: "ai-trading",
    question: "Does AI automatically trade for me?",
    answer: "No unrestricted autonomous trading is offered. AI can help analyse markets and develop strategy ideas, but you should review, validate and backtest any strategy before deciding whether to use it.",
    keywords: "AI automatically trade ideas strategy backtest",
  },
  {
    id: "integration",
    question: "Which broker integration is supported first?",
    answer: "The initial integration is cTrader Open API. Availability can depend on your broker and account eligibility.",
    keywords: "broker integration cTrader Open API accounts",
  },
  {
    id: "backtests",
    question: "Are backtest results guaranteed to repeat in live markets?",
    answer: "No. Backtests use historical data and assumptions. They cannot guarantee future performance; live market conditions, spreads, slippage and execution can differ.",
    keywords: "backtest results guaranteed historical future performance",
  },
  {
    id: "risk-limits",
    question: "What risk controls can I set?",
    answer: "You can configure trade-level risk and daily loss limits in the strategy and bot settings. These controls are not a guarantee against losses, and you should review the settings before using a strategy.",
    keywords: "risk controls limits loss exposure strategy bot",
  },
  {
    id: "sync",
    question: "What if my account stops synchronising?",
    answer: "Check your connection status, confirm your broker authorisation is still valid, and try reconnecting through Accounts. If the issue continues, submit a support request with the time of the issue and a screenshot that does not expose private credentials.",
    keywords: "account synchronising sync connection authorisation reconnect",
  },
] as const
