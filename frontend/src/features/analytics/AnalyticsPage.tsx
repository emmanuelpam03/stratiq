import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowDownRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  CircleDollarSign,
  Trophy,
} from "lucide-react"
import {
  analyticsSampleData,
  type AnalyticsChart,
} from "@/features/analytics/analytics-sample-data"

const chartTabs: AnalyticsChart[] = ["P/L (%)", "P/L ($)", "Equity"]
const periods = ["Last 30 days", "Last 7 days", "Last 90 days", "This year"]

const formatCurrency = (value: number) =>
  `${value < 0 ? "−" : "+"}$${Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`

export function AnalyticsPage() {
  const [period, setPeriod] = useState(periods[0])
  const [chart, setChart] = useState<AnalyticsChart>("P/L (%)")
  const [notice, setNotice] = useState("")
  const { kpis, outcomeBreakdown, instruments, strategies, timeframes, recentTrades, sourceLabel } =
    analyticsSampleData

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const notify = (message: string) => setNotice(message)
  const selectedChart = analyticsSampleData.performancePaths[chart]
  const outcomeColors = {
    winning: "var(--stratiq-green)",
    losing: "var(--stratiq-red)",
    breakeven: "var(--stratiq-subtle)",
  }
  const circumference = 2 * Math.PI * 58
  const winningLength = circumference * outcomeBreakdown[0].percent / 100
  const losingLength = circumference * outcomeBreakdown[1].percent / 100
  const maxInstrumentProfit = Math.max(...instruments.map(({ profitLoss }) => Math.abs(profitLoss)))

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1650px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">Analytics</h1>
            <p className="mt-1.5 mb-0 text-xs text-[var(--stratiq-muted)]">
              Track your trading performance, bot results and key metrics.
            </p>
          </div>
          <label className="sr-only" htmlFor="analytics-period">Analytics date range</label>
          <select
            className="min-h-10 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 text-xs text-[var(--stratiq-text)] outline-none focus:border-[var(--stratiq-accent)] focus:ring-2 focus:ring-[var(--stratiq-accent-soft)]"
            id="analytics-period"
            onChange={(event) => {
              setPeriod(event.target.value)
              notify(`Date range changed to ${event.target.value}. Metrics remain illustrative without an analytics service.`)
            }}
            value={period}
          >
            {periods.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        <section className="mb-4 grid grid-cols-2 gap-2.5 xl:grid-cols-4" aria-label="Performance metrics">
          <KpiCard
            label="Total P/L"
            value={formatCurrency(kpis.totalProfitLoss)}
            note={`+${kpis.profitChangePercent.toFixed(2)}%`}
            icon={CircleDollarSign}
            tone="positive"
          />
          <KpiCard
            label="Win rate"
            value={`${kpis.winRate.toFixed(1)}%`}
            note={`${kpis.wins} / ${kpis.trades} trades`}
            icon={Trophy}
          />
          <KpiCard
            label="Profit factor"
            value={kpis.profitFactor.toFixed(2)}
            icon={ChartNoAxesCombined}
          />
          <KpiCard
            label="Max drawdown"
            value={`${kpis.maxDrawdown.toFixed(2)}%`}
            icon={ArrowDownRight}
            tone="negative"
          />
        </section>

        <section className="mb-4 grid min-w-0 grid-cols-1 gap-3.5 xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,.85fr)]">
          <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[17px]">
            <div className="mb-1 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="m-0 text-sm font-semibold">Account Performance</h2>
                <p className="mt-1 mb-0 text-[10px] text-[var(--stratiq-muted)]">Cumulative performance over time.</p>
              </div>
              <div className="flex gap-1 rounded-full bg-[var(--stratiq-raised)] p-1" role="group" aria-label="Performance chart metric">
                {chartTabs.map((item) => (
                  <button
                    aria-pressed={chart === item}
                    className={`min-h-7 rounded-full px-2.5 text-[9px] transition focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)] ${
                      chart === item
                        ? "bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)]"
                        : "text-[var(--stratiq-muted)] hover:text-[var(--stratiq-text)]"
                    }`}
                    key={item}
                    onClick={() => {
                      setChart(item)
                      notify(`${item} chart selected.`)
                    }}
                    type="button"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <svg
              className="mt-2 h-[175px] w-full sm:h-[195px]"
              viewBox="0 0 760 210"
              preserveAspectRatio="none"
              role="img"
              aria-label={`Illustrative cumulative performance chart in ${chart}`}
            >
              <g stroke="var(--stratiq-line)" strokeDasharray="3 4">
                <line x1="0" y1="20" x2="760" y2="20" />
                <line x1="0" y1="60" x2="760" y2="60" />
                <line x1="0" y1="100" x2="760" y2="100" />
                <line x1="0" y1="140" x2="760" y2="140" />
                <line x1="0" y1="180" x2="760" y2="180" />
              </g>
              <path d={selectedChart.area} fill="var(--stratiq-green)" opacity="0.12" />
              <path
                d={selectedChart.line}
                fill="none"
                stroke={chart === "P/L (%)" ? "var(--stratiq-green)" : "var(--stratiq-accent)"}
                strokeWidth="2.7"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
            <div className="mt-1 flex flex-wrap justify-between gap-x-2 text-[8px] text-[var(--stratiq-muted)] sm:text-[9px]">
              {["Nov 22", "Nov 25", "Nov 28", "Dec 1", "Dec 4", "Dec 7", "Dec 10", "Dec 13", "Dec 16", "Dec 19", "Dec 22"].map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
            <p className="mt-2 mb-0 text-[9px] text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </article>

          <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[17px]">
            <h2 className="m-0 text-sm font-semibold">Trade Outcomes</h2>
            <p className="mt-1 mb-2 text-[10px] text-[var(--stratiq-muted)]">Breakdown of your trades.</p>
            <div className="grid min-w-0 grid-cols-1 items-center gap-2 sm:grid-cols-[155px_minmax(0,1fr)] xl:grid-cols-1 2xl:grid-cols-[155px_minmax(0,1fr)]">
              <svg className="mx-auto w-[155px]" viewBox="0 0 160 160" role="img" aria-label={`Sample win rate ${kpis.winRate}%`}>
                <circle cx="80" cy="80" r="58" fill="none" stroke="var(--stratiq-line)" strokeWidth="20" />
                <circle
                  cx="80"
                  cy="80"
                  r="58"
                  fill="none"
                  stroke={outcomeColors.winning}
                  strokeWidth="20"
                  strokeDasharray={`${winningLength} ${circumference}`}
                  transform="rotate(-90 80 80)"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="58"
                  fill="none"
                  stroke={outcomeColors.losing}
                  strokeWidth="20"
                  strokeDasharray={`${losingLength} ${circumference}`}
                  strokeDashoffset={-winningLength}
                  transform="rotate(-90 80 80)"
                />
                <text x="80" y="77" textAnchor="middle" fill="var(--stratiq-text)" fontSize="24" fontWeight="700">{kpis.winRate}%</text>
                <text x="80" y="96" textAnchor="middle" fill="var(--stratiq-muted)" fontSize="10">Win rate</text>
              </svg>
              <div className="min-w-0">
                {outcomeBreakdown.map(({ label, count, percent, type }) => (
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--stratiq-line)] py-2.5 text-[9px] last:border-0 sm:text-[10px]" key={label}>
                    <span className="flex min-w-0 items-center">
                      <span className="mr-1.5 size-2 shrink-0 rounded-full" style={{ backgroundColor: outcomeColors[type] }} />
                      <span className="truncate">{label}</span>
                    </span>
                    <strong className="shrink-0">{count} ({percent}%)</strong>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-2 mb-0 text-[9px] text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </article>
        </section>

        <section className="mb-4 grid min-w-0 grid-cols-1 gap-3.5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,.95fr)]">
          <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[17px]">
            <h2 className="mb-3 text-sm font-semibold">Performance by Instrument</h2>
            <div className="grid gap-3">
              {instruments.map(({ symbol, profitLoss }) => {
                const barWidth = `${Math.max(Math.abs(profitLoss) / maxInstrumentProfit * 100, 3)}%`
                return (
                  <div className="grid grid-cols-[56px_minmax(0,1fr)_78px] items-center gap-2 text-[9px] sm:grid-cols-[62px_minmax(0,1fr)_78px] sm:gap-2.5 sm:text-[10px]" key={symbol}>
                    <strong>{symbol}</strong>
                    <div className="h-3 overflow-hidden rounded bg-[var(--stratiq-raised)]">
                      <span
                        className={`block h-full rounded ${profitLoss < 0 ? "bg-[var(--stratiq-red)]" : "bg-[var(--stratiq-green)]"}`}
                        style={{ width: barWidth }}
                      />
                    </div>
                    <strong className={`text-right ${profitLoss < 0 ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-green)]"}`}>
                      {formatCurrency(profitLoss)}
                    </strong>
                  </div>
                )
              })}
            </div>
          </article>

          <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[17px]">
            <h2 className="mb-3 text-sm font-semibold">Strategy Performance</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[360px] border-collapse text-left">
                <caption className="sr-only">Illustrative performance by trading strategy</caption>
                <thead>
                  <tr className="bg-[var(--stratiq-raised)] text-[9px] text-[var(--stratiq-muted)]">
                    <th className="px-2 py-2 font-medium">Strategy</th>
                    <th className="px-2 py-2 font-medium">Trades</th>
                    <th className="px-2 py-2 font-medium">Win rate</th>
                    <th className="px-2 py-2 font-medium">P/L</th>
                  </tr>
                </thead>
                <tbody>
                  {strategies.map((item) => (
                    <tr className="border-b border-[var(--stratiq-line)] text-[9px] last:border-0" key={item.name}>
                      <td className="px-2 py-2.5">{item.name}</td>
                      <td className="px-2 py-2.5 text-[var(--stratiq-muted)]">{item.trades}</td>
                      <td className="px-2 py-2.5 text-[var(--stratiq-muted)]">{item.winRate.toFixed(1)}%</td>
                      <td className={`px-2 py-2.5 font-semibold ${item.profitLoss < 0 ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-green)]"}`}>
                        {formatCurrency(item.profitLoss)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[17px]">
            <h2 className="mb-2 text-sm font-semibold">Performance by Timeframe</h2>
            <svg className="h-[175px] w-full" viewBox="0 0 330 175" role="img" aria-label="Illustrative performance by trading timeframe">
              <g stroke="var(--stratiq-line)" strokeDasharray="3 4">
                {[20, 55, 90, 125].map((y) => <line key={y} x1="28" y1={y} x2="320" y2={y} />)}
              </g>
              {timeframes.map(({ label, percent }, index) => {
                const x = 40 + index * 54
                const height = percent * 4.15
                const y = 125 - height
                return (
                  <g key={label}>
                    <rect x={x} y={y} width="34" height={height} rx="4" fill="var(--stratiq-accent)" />
                    <text x={x + 17} y={y - 6} textAnchor="middle" fill="var(--stratiq-text)" fontSize="9">+{percent}%</text>
                    <text x={x + 17} y="145" textAnchor="middle" fill="var(--stratiq-muted)" fontSize="9">{label}</text>
                  </g>
                )
              })}
            </svg>
            <p className="mt-1 mb-0 text-[9px] text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </article>
        </section>

        <section className="overflow-hidden rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)]">
          <div className="flex flex-col items-start justify-between gap-2 p-4 sm:flex-row sm:items-center sm:px-5">
            <div>
              <h2 className="m-0 text-sm font-semibold">Recent Trades</h2>
              <p className="mt-1 mb-0 text-[10px] text-[var(--stratiq-muted)]">Sample recent trades for prototype purposes.</p>
            </div>
            <Link
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] px-3 text-[10px] font-medium transition hover:border-[var(--stratiq-accent-border)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
              to="/trading-journal"
            >
              View all trades <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <caption className="sr-only">Illustrative recent trade history</caption>
              <thead>
                <tr className="bg-[var(--stratiq-raised)] text-[9px] text-[var(--stratiq-muted)]">
                  <th className="px-3 py-2.5 font-medium sm:px-4">Time</th>
                  <th className="px-3 py-2.5 font-medium sm:px-4">Instrument</th>
                  <th className="px-3 py-2.5 font-medium sm:px-4">Strategy</th>
                  <th className="px-3 py-2.5 font-medium sm:px-4">Type</th>
                  <th className="px-3 py-2.5 font-medium sm:px-4">Entry</th>
                  <th className="px-3 py-2.5 font-medium sm:px-4">Exit</th>
                  <th className="px-3 py-2.5 font-medium sm:px-4">P/L</th>
                </tr>
              </thead>
              <tbody>
                {recentTrades.map((trade) => (
                  <tr className="border-b border-[var(--stratiq-line)] text-[10px] last:border-0" key={`${trade.time}-${trade.instrument}`}>
                    <td className="px-3 py-3 text-[var(--stratiq-muted)] sm:px-4">{trade.time}</td>
                    <td className="px-3 py-3 font-medium sm:px-4">{trade.instrument}</td>
                    <td className="px-3 py-3 text-[var(--stratiq-muted)] sm:px-4">{trade.strategy}</td>
                    <td className="px-3 py-3 sm:px-4">
                      <span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${trade.type === "BUY" ? "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]" : "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]"}`}>
                        {trade.type}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-[var(--stratiq-muted)] sm:px-4">{trade.entry}</td>
                    <td className="px-3 py-3 text-[var(--stratiq-muted)] sm:px-4">{trade.exit}</td>
                    <td className={`px-3 py-3 font-semibold sm:px-4 ${trade.profitLoss < 0 ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-green)]"}`}>
                      {formatCurrency(trade.profitLoss)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="m-0 border-t border-[var(--stratiq-line)] px-4 py-3 text-[9px] leading-4 text-[var(--stratiq-muted)]">{sourceLabel}</p>
        </section>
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

function KpiCard({
  label,
  value,
  note,
  icon: Icon,
  tone,
}: {
  label: string
  value: string
  note?: string
  icon: typeof CircleDollarSign
  tone?: "positive" | "negative"
}) {
  const toneClass = tone === "positive"
    ? "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]"
    : tone === "negative"
      ? "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]"
      : "bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]"

  return (
    <article className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-3 sm:gap-3.5 sm:p-4">
      <span className={`grid size-9 shrink-0 place-items-center rounded-lg sm:size-12 ${toneClass}`}>
        <Icon size={18} strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <p className="mb-0.5 text-[9px] text-[var(--stratiq-muted)] sm:text-[11px]">{label}</p>
        <p className={`m-0 truncate text-[17px] leading-tight font-bold sm:text-[22px] ${tone === "positive" ? "text-[var(--stratiq-green)]" : tone === "negative" ? "text-[var(--stratiq-red)]" : ""}`}>
          {value}
        </p>
        {note && <p className={`mt-1 mb-0 text-[9px] ${label === "Win rate" ? "text-[var(--stratiq-muted)]" : "text-[var(--stratiq-green)]"}`}>{note}</p>}
      </div>
    </article>
  )
}
