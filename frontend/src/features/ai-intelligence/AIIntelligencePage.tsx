import { useEffect, useState, type FormEvent } from "react"
import {
  ArrowRight,
  Bot,
  ChartNoAxesCombined,
  CircleHelp,
  Lightbulb,
  Newspaper,
  Paperclip,
  Send,
  Sparkles,
} from "lucide-react"
import { aiIntelligenceSampleData } from "@/features/ai-intelligence/ai-intelligence-sample-data"

const tabs = [
  { label: "Market Insights", icon: ChartNoAxesCombined },
  { label: "Trade Ideas", icon: Lightbulb },
  { label: "Strategy Assistant", icon: Bot },
  { label: "News & Events", icon: Newspaper },
]

const sentimentClass = {
  Bullish: "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]",
  Neutral: "bg-[var(--stratiq-raised)] text-[var(--stratiq-muted)]",
  Bearish: "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]",
} as const

export function AIIntelligencePage() {
  const [activeTab, setActiveTab] = useState("Market Insights")
  const [question, setQuestion] = useState("")
  const [notice, setNotice] = useState("")
  const { market, tradeIdeas, sentiment, prompts, sourceLabel } = aiIntelligenceSampleData

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const notify = (message: string) => setNotice(message)
  const sendQuestion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!question.trim()) {
      notify("Enter a question first.")
      return
    }
    notify("AI answers aren’t available until the AI service is configured.")
  }

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1600px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="flex items-center gap-2.5">
          <Sparkles className="text-[var(--stratiq-accent)]" size={25} strokeWidth={1.8} />
          <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">AI Intelligence</h1>
        </div>
        <p className="mt-1.5 mb-5 text-xs text-[var(--stratiq-muted)]">
          AI-powered market analysis, trade ideas and strategy insights.
        </p>

        <nav className="mb-4 grid grid-cols-2 gap-1 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-1 sm:grid-cols-4" aria-label="AI intelligence sections">
          {tabs.map(({ label, icon: Icon }) => {
            const selected = activeTab === label
            return (
              <button
                aria-current={selected ? "page" : undefined}
                className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[10px] transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--stratiq-accent)] sm:text-[11px] ${
                  selected
                    ? "bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)]"
                    : "text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)]"
                }`}
                key={label}
                onClick={() => {
                  setActiveTab(label)
                  notify(`${label} selected. Connect the relevant AI service to load live content.`)
                }}
                type="button"
              >
                <Icon size={14} /> {label}
              </button>
            )
          })}
        </nav>

        <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(300px,.75fr)]">
          <section className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[18px]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--stratiq-line)] pb-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]">
                  <ChartNoAxesCombined size={19} />
                </span>
                <div className="min-w-0">
                  <h2 className="m-0 text-sm font-bold">{market.symbol} ({market.name})</h2>
                  <p className="mt-0.5 mb-0 text-[10px] text-[var(--stratiq-muted)]">Market analysis · Sample snapshot</p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="m-0 text-base font-bold sm:text-lg">${market.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
                <p className="m-0 text-[10px] font-semibold text-[var(--stratiq-green)]">+{market.changePercent.toFixed(2)}%</p>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 pt-4 lg:grid-cols-[minmax(185px,.75fr)_minmax(0,1.25fr)]">
              <div className="min-w-0">
                <span className="mb-2 inline-flex items-center gap-1.5 rounded-lg bg-[var(--stratiq-green-soft)] px-2.5 py-1.5 text-[10px] font-bold text-[var(--stratiq-green)]">
                  <ChartNoAxesCombined size={13} /> {market.bias}
                </span>
                <p className="mb-3 text-[11px] leading-[1.7] text-[var(--stratiq-muted)]">{market.analysis}</p>
                <div className="border-t border-[var(--stratiq-line)] pt-1.5">
                  <MarketLevel label="Key resistance" value={`$${market.resistance.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} direction="up" />
                  <MarketLevel label="Key support" value={`$${market.support.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} direction="down" />
                  <MarketLevel label="Next target" value={`$${market.target.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} direction="target" />
                </div>
              </div>

              <div className="min-w-0">
                <svg
                  className="h-[190px] w-full rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] sm:h-[230px]"
                  viewBox="0 0 440 230"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label="Illustrative XAUUSD price and moving average chart"
                >
                  <g stroke="var(--stratiq-line)" strokeDasharray="3 4">
                    <line x1="0" y1="40" x2="440" y2="40" />
                    <line x1="0" y1="90" x2="440" y2="90" />
                    <line x1="0" y1="140" x2="440" y2="140" />
                    <line x1="0" y1="190" x2="440" y2="190" />
                  </g>
                  <path
                    d="M5 190 L25 177 L45 160 L65 171 L85 151 L105 158 L125 138 L145 143 L165 120 L185 127 L205 111 L225 119 L245 94 L265 101 L285 80 L305 91 L325 68 L345 77 L365 53 L385 62 L405 34 L425 24"
                    fill="none"
                    stroke="var(--stratiq-green)"
                    strokeWidth="3"
                  />
                  <path
                    d="M5 205 Q120 175 220 145 T435 95"
                    fill="none"
                    stroke="var(--stratiq-accent)"
                    strokeWidth="2.5"
                  />
                  <g fill="var(--stratiq-muted)" fontSize="10">
                    <text x="8" y="220">12:00</text>
                    <text x="145" y="220">18:00</text>
                    <text x="250" y="220">6 Jan</text>
                    <text x="355" y="220">12:00</text>
                  </g>
                </svg>
                <p className="mt-2 mb-0 text-[9px] leading-4 text-[var(--stratiq-muted)]">{sourceLabel}</p>
              </div>
            </div>
          </section>

          <aside className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[18px]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="m-0 text-sm font-semibold"><Lightbulb className="mr-1.5 inline text-[var(--stratiq-accent)]" size={15} />AI Trade Setups</h2>
                <p className="mt-1 mb-0 text-[10px] leading-5 text-[var(--stratiq-muted)]">
                  Potential trade ideas based on selected market conditions.
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-[var(--stratiq-line)] px-2 py-1 text-[8px] font-semibold uppercase tracking-wide text-[var(--stratiq-muted)]">Sample</span>
            </div>
            <div className="my-3 grid gap-2">
              {tradeIdeas.map((idea) => (
                <article className="grid min-w-0 grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 rounded-lg border border-[var(--stratiq-line)] p-2.5 sm:grid-cols-[.7fr_auto_1.5fr_auto]" key={idea.symbol}>
                  <strong className="text-[11px]">{idea.symbol}</strong>
                  <span className={`w-fit rounded-full px-2 py-0.5 text-[9px] font-bold ${idea.side === "BUY" ? "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]" : "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]"}`}>
                    {idea.side}
                  </span>
                  <span className="col-span-2 text-[9px] leading-5 text-[var(--stratiq-muted)] sm:col-span-1">
                    Entry {idea.entry} · TP {idea.target} · SL {idea.stop}
                  </span>
                  <span className="hidden text-[var(--stratiq-subtle)] sm:inline" aria-hidden="true">›</span>
                </article>
              ))}
            </div>
            <button
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-[var(--stratiq-accent)] px-3 text-xs font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
              onClick={() => notify("Trade ideas are illustrative; live idea generation isn’t connected.")}
              type="button"
            >
              View all trade ideas <ArrowRight size={14} />
            </button>
            <p className="mt-2 mb-0 text-center text-[9px] text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </aside>
        </div>

        <div className="mt-4 grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(300px,.85fr)]">
          <section className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[18px]">
            <h2 className="m-0 text-sm font-semibold"><Bot className="mr-1.5 inline text-[var(--stratiq-accent)]" size={16} />Ask STRATIQ AI</h2>
            <p className="mt-1 mb-0 text-[10px] text-[var(--stratiq-muted)]">
              Get market analysis, strategy advice or help building your bot.
            </p>
            <form className="mt-3 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] p-2.5" onSubmit={sendQuestion}>
              <label className="sr-only" htmlFor="ai-question">Ask STRATIQ AI</label>
              <textarea
                className="min-h-[76px] w-full resize-y bg-transparent p-1 text-xs text-[var(--stratiq-text)] outline-none placeholder:text-[var(--stratiq-subtle)] focus-visible:ring-2 focus-visible:ring-[var(--stratiq-accent)]"
                id="ai-question"
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask anything about the markets, strategies or your bots..."
                value={question}
              />
              <div className="flex items-center justify-between gap-3 border-t border-[var(--stratiq-line)] pt-2">
                <button
                  aria-label="Attachments unavailable"
                  className="grid size-8 place-items-center rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] text-[var(--stratiq-muted)] transition hover:text-[var(--stratiq-text)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                  onClick={() => notify("Attachments aren’t available in this preview.")}
                  type="button"
                >
                  <Paperclip size={14} />
                </button>
                <button
                  aria-label="Send question"
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-[var(--stratiq-accent)] px-3 text-[10px] font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
                  type="submit"
                >
                  Ask AI <Send size={12} />
                </button>
              </div>
            </form>
            <div className="mt-3 flex flex-wrap gap-2" aria-label="Suggested questions">
              {prompts.map((prompt) => (
                <button
                  className="rounded-full border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] px-2.5 py-1.5 text-[9px] text-[var(--stratiq-text)] transition hover:border-[var(--stratiq-accent-border)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                  key={prompt}
                  onClick={() => setQuestion(prompt)}
                  type="button"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </section>

          <section className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[18px]">
            <h2 className="m-0 text-sm font-semibold"><ChartNoAxesCombined className="mr-1.5 inline text-[var(--stratiq-accent)]" size={16} />Market Sentiment</h2>
            <p className="mt-1 mb-3 text-[10px] text-[var(--stratiq-muted)]">
              Overall sample sentiment across key instruments.
            </p>
            <div className="grid min-w-0 grid-cols-1 items-center gap-3 sm:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
              <svg className="mx-auto w-full max-w-[190px]" viewBox="0 0 200 125" role="img" aria-label={`Sample market sentiment ${sentiment.score}% ${sentiment.label}`}>
                <path d="M20 105 A80 80 0 0 1 180 105" fill="none" stroke="var(--stratiq-line)" strokeWidth="15" strokeLinecap="round" />
                <path d="M20 105 A80 80 0 0 1 158 48" fill="none" stroke="var(--stratiq-green)" strokeWidth="15" strokeLinecap="round" />
                <text x="100" y="86" textAnchor="middle" fill="var(--stratiq-text)" fontSize="28" fontWeight="700">{sentiment.score}%</text>
                <text x="100" y="108" textAnchor="middle" fill="var(--stratiq-green)" fontSize="13" fontWeight="700">{sentiment.label}</text>
              </svg>
              <ul className="m-0 min-w-0 list-none overflow-hidden rounded-lg border border-[var(--stratiq-line)] p-0">
                {sentiment.instruments.map(({ symbol, sentiment: mood }, index) => (
                  <li className={`flex items-center justify-between gap-3 px-3 py-2.5 text-[10px] ${index < sentiment.instruments.length - 1 ? "border-b border-[var(--stratiq-line)]" : ""}`} key={symbol}>
                    <strong>{symbol}</strong>
                    <span className={`rounded-full px-2 py-0.5 text-[9px] font-medium ${sentimentClass[mood]}`}>{mood}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-2 mb-0 text-[9px] text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </section>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 py-2.5 text-[10px] leading-5 text-[var(--stratiq-muted)]">
          <CircleHelp className="mt-0.5 shrink-0 text-[var(--stratiq-accent)]" size={14} />
          <p className="m-0">
            AI analysis, trade setups, prices and sentiment shown here are illustrative only—not live advice, market data or a recommendation to trade.
          </p>
        </div>
      </div>

      {notice && (
        <div
          className="fixed right-4 bottom-4 z-[60] max-w-[calc(100vw-2rem)] rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] px-4 py-3 text-xs text-[var(--stratiq-text)] shadow-xl sm:right-6"
          role="status"
        >
          {notice}
        </div>
      )}
    </main>
  )
}

function MarketLevel({
  label,
  value,
  direction,
}: {
  label: string
  value: string
  direction: "up" | "down" | "target"
}) {
  const prefix = direction === "up" ? "↑" : direction === "down" ? "↓" : "◎"
  return (
    <div className="flex items-center justify-between gap-2 py-1.5 text-[10px]">
      <span className="text-[var(--stratiq-muted)]">{prefix} {label}</span>
      <strong className="shrink-0 font-semibold">{value}</strong>
    </div>
  )
}
