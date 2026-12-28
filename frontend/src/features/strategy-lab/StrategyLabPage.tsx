import { useEffect, useState, type ReactNode } from "react"
import { Link } from "react-router-dom"
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
} from "lucide-react"
import {
  strategyLabSampleData,
  type StrategyChart,
} from "@/features/strategy-lab/strategy-lab-sample-data"

const tabs = ["Discover Strategies", "Backtest", "Optimise", "Templates"]
const chartTabs: StrategyChart[] = ["Equity Curve", "Trades", "Drawdown"]

const chartStroke: Record<StrategyChart, string> = {
  "Equity Curve": "var(--stratiq-green)",
  Trades: "var(--stratiq-accent)",
  Drawdown: "var(--stratiq-red)",
}

const strategyTypeClass: Record<string, string> = {
  "Trend Following": "bg-[var(--stratiq-accent-soft)] text-[var(--stratiq-accent)]",
  "Mean Reversion": "bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]",
  Breakout: "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]",
}

export function StrategyLabPage() {
  const [activeTab, setActiveTab] = useState("Discover Strategies")
  const [chart, setChart] = useState<StrategyChart>("Equity Curve")
  const [instrument, setInstrument] = useState("XAUUSD (Gold)")
  const [timeframe, setTimeframe] = useState("H1")
  const [period, setPeriod] = useState("Last 6 months")
  const [capital, setCapital] = useState("10000")
  const [capitalError, setCapitalError] = useState("")
  const [notice, setNotice] = useState("")
  const { featured, savedStrategies, sourceLabel } = strategyLabSampleData

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const notify = (message: string) => setNotice(message)
  const runBacktest = () => {
    const parsedCapital = Number(capital)
    if (!Number.isFinite(parsedCapital) || parsedCapital <= 0) {
      setCapitalError("Enter an initial capital greater than zero.")
      return
    }
    setCapitalError("")
    notify("Backtesting requires historical market data and a configured backend.")
  }

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1600px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-[var(--stratiq-accent-soft)] text-[var(--stratiq-accent)]" aria-hidden="true">
            <Search size={17} />
          </span>
          <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">Strategy Lab</h1>
        </div>
        <p className="mt-1.5 mb-5 text-xs text-[var(--stratiq-muted)]">
          Discover, backtest and optimise trading strategies before going live.
        </p>

        <nav className="mb-4 grid grid-cols-2 gap-1 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-1 sm:grid-cols-4" aria-label="Strategy Lab sections">
          {tabs.map((tab) => (
            <button
              aria-pressed={activeTab === tab}
              className={`min-h-10 rounded-lg px-2 py-2 text-[10px] transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--stratiq-accent)] sm:text-[11px] ${
                activeTab === tab
                  ? "bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)]"
                  : "text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)]"
              }`}
              key={tab}
              onClick={() => {
                setActiveTab(tab)
                notify(`${tab} selected.`)
              }}
              type="button"
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,.7fr)]">
          <section className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[17px]">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-start">
              <div className="min-w-0">
                <h2 className="m-0 text-base font-bold sm:text-[19px]">
                  {featured.name}
                  <span className="ml-2 inline-block rounded-full bg-[var(--stratiq-raised)] px-2 py-1 align-middle text-[9px] font-medium text-[var(--stratiq-muted)]">
                    {featured.type}
                  </span>
                </h2>
                <p className="mt-1 mb-0 text-[10px] leading-5 text-[var(--stratiq-muted)]">{featured.description}</p>
              </div>
              <div className="flex w-full shrink-0 gap-2 sm:w-auto">
                <button
                  className="min-h-9 flex-1 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 text-[11px] font-medium transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)] sm:flex-none"
                  onClick={() => notify("Strategy saved in this preview.")}
                  type="button"
                >
                  ☆ Save
                </button>
                <Link
                  className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3 text-center text-[10px] font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] sm:flex-none sm:text-[11px]"
                  to="/bot-studio"
                >
                  Use in Bot Studio <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>

            <div className="mt-4 grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-[165px_minmax(0,1fr)]">
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                <StrategyMetric label="Total return" value={`+${featured.metrics.totalReturn.toFixed(2)}%`} positive />
                <StrategyMetric label="Win rate" value={`${featured.metrics.winRate.toFixed(1)}%`} />
                <StrategyMetric label="Profit factor" value={featured.metrics.profitFactor.toFixed(2)} />
                <StrategyMetric label="Max drawdown" value={`−${featured.metrics.maxDrawdown.toFixed(2)}%`} negative />
              </div>

              <div className="min-w-0 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] p-2.5 sm:p-3">
                <div className="mb-2 flex flex-wrap gap-1.5" role="group" aria-label="Backtest chart view">
                  {chartTabs.map((chartTab) => (
                    <button
                      aria-pressed={chart === chartTab}
                      className={`min-h-7 rounded-full px-2.5 text-[9px] transition focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)] ${
                        chart === chartTab
                          ? "bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)]"
                          : "bg-[var(--stratiq-raised)] text-[var(--stratiq-muted)] hover:text-[var(--stratiq-text)]"
                      }`}
                      key={chartTab}
                      onClick={() => {
                        setChart(chartTab)
                        notify(`${chartTab} view selected.`)
                      }}
                      type="button"
                    >
                      {chartTab}
                    </button>
                  ))}
                </div>
                <svg
                  className="h-[190px] w-full sm:h-[230px]"
                  viewBox="0 0 650 230"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label={`Illustrative ${chart.toLowerCase()} for ${featured.name}`}
                >
                  <g stroke="var(--stratiq-line)" strokeDasharray="3 4">
                    <line x1="0" y1="35" x2="650" y2="35" />
                    <line x1="0" y1="80" x2="650" y2="80" />
                    <line x1="0" y1="125" x2="650" y2="125" />
                    <line x1="0" y1="170" x2="650" y2="170" />
                    <line x1="0" y1="215" x2="650" y2="215" />
                  </g>
                  <path
                    d={strategyLabSampleData.chartPaths[chart]}
                    fill="none"
                    stroke={chartStroke[chart]}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="mt-1 flex flex-wrap justify-between gap-x-3 gap-y-1 text-[8px] text-[var(--stratiq-muted)] sm:text-[9px]">
                  <span>Jul 2025</span><span>Aug 2025</span><span>Sep 2025</span>
                  <span>Oct 2025</span><span>Nov 2025</span><span>Dec 2025</span>
                </div>
              </div>
            </div>
            <p className="mt-3 mb-0 text-[9px] leading-4 text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </section>

          <aside className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[17px]">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
              <Settings2 size={16} className="text-[var(--stratiq-accent)]" /> Backtest Settings
            </h2>
            <div className="grid grid-cols-1 gap-x-3 md:grid-cols-2 xl:grid-cols-1">
              <LabSelect id="lab-instrument" label="Instrument" value={instrument} onChange={setInstrument}>
                <option>XAUUSD (Gold)</option>
                <option>EURUSD</option>
                <option>GBPUSD</option>
              </LabSelect>
              <LabSelect id="lab-timeframe" label="Timeframe" value={timeframe} onChange={setTimeframe}>
                <option>H1</option>
                <option>M15</option>
                <option>H4</option>
                <option>D1</option>
              </LabSelect>
              <LabSelect id="lab-period" label="Period" value={period} onChange={setPeriod}>
                <option>Last 6 months</option>
                <option>Last 12 months</option>
                <option>Last 3 months</option>
              </LabSelect>
              <div className="mb-3 min-w-0">
                <label className="mb-1.5 block text-[10px] font-semibold" htmlFor="initial-capital">Initial capital (USD)</label>
                <input
                  aria-describedby={capitalError ? "capital-error" : undefined}
                  aria-invalid={Boolean(capitalError)}
                  className="min-h-10 w-full rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] px-3 text-xs text-[var(--stratiq-text)] outline-none focus:border-[var(--stratiq-accent)] focus:ring-2 focus:ring-[var(--stratiq-accent-soft)]"
                  id="initial-capital"
                  min="1"
                  onChange={(event) => {
                    setCapital(event.target.value)
                    if (capitalError) setCapitalError("")
                  }}
                  step="100"
                  type="number"
                  value={capital}
                />
                {capitalError && <p className="mt-1 mb-0 text-[10px] text-[var(--stratiq-red)]" id="capital-error" role="alert">{capitalError}</p>}
              </div>
            </div>
            <button
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3 text-xs font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
              onClick={runBacktest}
              type="button"
            >
              <ChartNoAxesCombined size={14} /> Run Backtest
            </button>
          </aside>
        </div>

        <section className="mt-4 overflow-hidden rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)]" aria-label="Saved strategies">
          <div className="flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-5">
            <div>
              <h2 className="m-0 text-sm font-semibold">Saved Strategies ({savedStrategies.length})</h2>
              <p className="mt-1 mb-0 text-[9px] text-[var(--stratiq-muted)]">Example strategies and results for layout preview.</p>
            </div>
            <Link
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3 text-[10px] font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
              to="/bot-studio"
            >
              <Plus size={13} /> Create from scratch
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">Illustrative saved strategies and backtest results</caption>
              <thead>
                <tr className="bg-[var(--stratiq-raised)] text-[9px] font-medium text-[var(--stratiq-muted)]">
                  <th className="px-3 py-3 font-medium sm:px-4">Strategy</th>
                  <th className="px-3 py-3 font-medium sm:px-4">Type</th>
                  <th className="px-3 py-3 font-medium sm:px-4">Instrument</th>
                  <th className="px-3 py-3 font-medium sm:px-4">Timeframe</th>
                  <th className="px-3 py-3 font-medium sm:px-4">Total return</th>
                  <th className="px-3 py-3 font-medium sm:px-4">Win rate</th>
                  <th className="px-3 py-3 font-medium sm:px-4">Last tested</th>
                  <th className="px-3 py-3 text-right font-medium sm:px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {savedStrategies.map((item) => (
                  <tr className="border-t border-[var(--stratiq-line)] text-[10px]" key={item.name}>
                    <td className="px-3 py-3.5 font-semibold sm:px-4">{item.name}</td>
                    <td className="px-3 py-3.5 sm:px-4">
                      <span className={`rounded-full px-2 py-1 text-[9px] font-medium ${strategyTypeClass[item.type]}`}>{item.type}</span>
                    </td>
                    <td className="px-3 py-3.5 text-[var(--stratiq-muted)] sm:px-4">{item.instrument}</td>
                    <td className="px-3 py-3.5 text-[var(--stratiq-muted)] sm:px-4">{item.timeframe}</td>
                    <td className="px-3 py-3.5 font-semibold text-[var(--stratiq-green)] sm:px-4">+{item.totalReturn.toFixed(2)}%</td>
                    <td className="px-3 py-3.5 text-[var(--stratiq-muted)] sm:px-4">{item.winRate.toFixed(1)}%</td>
                    <td className="px-3 py-3.5 text-[var(--stratiq-muted)] sm:px-4">{item.lastTested}</td>
                    <td className="px-3 py-3.5 text-right sm:px-4">
                      <button
                        aria-label={`Actions for ${item.name}`}
                        className="inline-grid size-8 place-items-center rounded-lg bg-[var(--stratiq-raised)] text-[var(--stratiq-text)] transition hover:text-[var(--stratiq-accent)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                        onClick={() => notify(`Strategy actions for ${item.name} aren’t connected in this preview.`)}
                        type="button"
                      >
                        <MoreHorizontal size={15} />
                      </button>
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

function StrategyMetric({
  label,
  value,
  positive,
  negative,
}: {
  label: string
  value: string
  positive?: boolean
  negative?: boolean
}) {
  return (
    <div className="rounded-lg border border-[var(--stratiq-line)] p-2.5 sm:p-3">
      <p className="mb-1 text-[9px] text-[var(--stratiq-muted)]">{label}</p>
      <p className={`m-0 text-base font-bold sm:text-[22px] ${positive ? "text-[var(--stratiq-green)]" : negative ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-text)]"}`}>
        {value}
      </p>
    </div>
  )
}

function LabSelect({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  children: ReactNode
}) {
  return (
    <div className="mb-3 min-w-0">
      <label className="mb-1.5 block text-[10px] font-semibold" htmlFor={id}>{label}</label>
      <select
        className="min-h-10 w-full rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] px-3 text-xs text-[var(--stratiq-text)] outline-none focus:border-[var(--stratiq-accent)] focus:ring-2 focus:ring-[var(--stratiq-accent-soft)]"
        id={id}
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {children}
      </select>
    </div>
  )
}
