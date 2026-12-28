import { useEffect, useState, type FormEvent, type ReactNode } from "react"
import { useNavigate } from "react-router-dom"
import {
  ArrowRight,
  Check,
  CircleHelp,
  Settings2,
} from "lucide-react"
import {
  botStudioSampleData,
  type BotStudioStrategy,
} from "@/features/bot-studio/bot-studio-sample-data"

const fieldClass =
  "min-h-10 w-full rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] px-3 text-xs text-[var(--stratiq-text)] outline-none transition focus:border-[var(--stratiq-accent)] focus:ring-2 focus:ring-[var(--stratiq-accent-soft)]"

const steps = ["Strategy", "Rules", "Risk", "Backtest", "Deploy"]

export function BotStudioPage() {
  const navigate = useNavigate()
  const [strategy, setStrategy] = useState<BotStudioStrategy>("Trend Following")
  const [botName, setBotName] = useState("Gold Trend Rider")
  const [description, setDescription] = useState("Trades with the overall trend on gold (XAUUSD).")
  const [instrument, setInstrument] = useState("XAUUSD (Gold)")
  const [timeframe, setTimeframe] = useState("H1")
  const [account, setAccount] = useState("Practice (DEMO-1001)")
  const [trend, setTrend] = useState("EMA (50)")
  const [confirmation, setConfirmation] = useState("RSI (14)")
  const [entryType, setEntryType] = useState("Pullback")
  const [nameError, setNameError] = useState("")
  const [notice, setNotice] = useState("")
  const selectedSymbol = instrument.split(" ")[0]

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2800)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const handleNext = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!botName.trim()) {
      setNameError("Enter a name for your bot to continue.")
      return
    }
    setNameError("")
    setNotice("This setup is a preview; entry and exit rules aren’t connected yet.")
  }

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1650px] px-4 pt-6 pb-10 sm:px-6 sm:pt-7 lg:px-8">
        <div>
          <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">Bot Studio</h1>
          <p className="mt-1.5 mb-0 text-xs text-[var(--stratiq-muted)]">
            Build your trading bot by setting up a strategy, rules and risk controls.
          </p>
        </div>

        <div className="mt-5 grid min-w-0 grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,.8fr)] xl:gap-[18px]">
          <section className="min-w-0">
            <ol className="mb-4 flex list-none items-center gap-2 overflow-x-auto px-0 pt-1 pb-2" aria-label="Bot setup steps">
              {steps.map((step, index) => {
                const current = index === 0
                return (
                  <li className="flex shrink-0 items-center gap-2" key={step} aria-current={current ? "step" : undefined}>
                    {index > 0 && <span className="h-px w-5 shrink-0 bg-[var(--stratiq-line)] sm:w-7" aria-hidden="true" />}
                    <span className={`inline-flex items-center gap-2 whitespace-nowrap text-[11px] ${current ? "font-semibold text-[var(--stratiq-accent)]" : "text-[var(--stratiq-muted)]"}`}>
                      <span className={`grid size-8 shrink-0 place-items-center rounded-full border text-[11px] ${current ? "border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] font-bold text-[var(--stratiq-button-text)]" : "border-[var(--stratiq-line)]"}`}>
                        {index + 1}
                      </span>
                      {step}
                    </span>
                  </li>
                )
              })}
            </ol>

            <form
              className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-5"
              onSubmit={handleNext}
            >
              <div>
                <h2 className="m-0 text-base font-semibold">1. Choose a strategy</h2>
                <p className="mt-1 mb-0 text-[11px] leading-5 text-[var(--stratiq-muted)]">
                  Start with a strategy template or build your own from scratch.
                </p>
              </div>

              <fieldset className="mt-4 mb-5 min-w-0 border-0 p-0">
                <legend className="sr-only">Choose a strategy</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
                  {botStudioSampleData.strategies.map((item) => {
                    const selected = strategy === item.name
                    return (
                      <button
                        aria-pressed={selected}
                        className={`flex min-h-[126px] flex-col items-center justify-start rounded-lg border p-3 text-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] last:col-span-2 sm:last:col-span-1 ${
                          selected
                            ? "border-2 border-[var(--stratiq-accent)] bg-[var(--stratiq-raised)] p-[11px]"
                            : "border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] hover:border-[var(--stratiq-accent-border)] hover:bg-[var(--stratiq-raised)]"
                        }`}
                        key={item.name}
                        onClick={() => setStrategy(item.name)}
                        type="button"
                      >
                        <span className="mb-1.5 text-2xl leading-7 text-[var(--stratiq-accent)]" aria-hidden="true">{item.symbol}</span>
                        <span className="text-[11px] font-semibold">{item.name}</span>
                        <span className="mt-1 text-[9px] leading-[1.4] text-[var(--stratiq-muted)]">{item.description}</span>
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-x-4 gap-y-3.5 border-t border-[var(--stratiq-line)] pt-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label className="mb-1.5 block text-[11px] font-semibold" htmlFor="bot-name">Bot name</label>
                  <input
                    aria-describedby={nameError ? "bot-name-error" : undefined}
                    aria-invalid={Boolean(nameError)}
                    className={fieldClass}
                    id="bot-name"
                    maxLength={48}
                    onChange={(event) => {
                      setBotName(event.target.value)
                      if (nameError) setNameError("")
                    }}
                    required
                    value={botName}
                  />
                  {nameError && <p className="mt-1 mb-0 text-[10px] text-[var(--stratiq-red)]" id="bot-name-error" role="alert">{nameError}</p>}
                </div>
                <div className="min-w-0">
                  <label className="mb-1.5 block text-[11px] font-semibold" htmlFor="bot-description">
                    Description <span className="font-normal text-[var(--stratiq-muted)]">(optional)</span>
                  </label>
                  <input
                    className={fieldClass}
                    id="bot-description"
                    maxLength={160}
                    onChange={(event) => setDescription(event.target.value)}
                    value={description}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:col-span-2 sm:grid-cols-3">
                  <FormSelect id="instrument" label="Instrument" value={instrument} onChange={setInstrument}>
                    <option>XAUUSD (Gold)</option>
                    <option>EURUSD</option>
                    <option>GBPUSD</option>
                    <option>US500</option>
                  </FormSelect>
                  <FormSelect id="timeframe" label="Timeframe" value={timeframe} onChange={setTimeframe}>
                    <option>H1</option>
                    <option>M15</option>
                    <option>M5</option>
                    <option>H4</option>
                    <option>D1</option>
                  </FormSelect>
                  <FormSelect id="account" label="Account" value={account} onChange={setAccount}>
                    <option>Practice (DEMO-1001)</option>
                    <option>Main (LIVE-2002)</option>
                  </FormSelect>
                </div>

                <div className="sm:col-span-2 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] p-3.5 sm:p-4">
                  <h3 className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
                    <Settings2 size={15} className="text-[var(--stratiq-accent)]" /> Strategy settings
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <FormSelect id="trend-indicator" label="Trend indicator" value={trend} onChange={setTrend}>
                      <option>EMA (50)</option>
                      <option>SMA (20)</option>
                      <option>EMA (200)</option>
                    </FormSelect>
                    <FormSelect id="confirmation" label="Confirmation" value={confirmation} onChange={setConfirmation}>
                      <option>RSI (14)</option>
                      <option>MACD</option>
                      <option>Stochastic</option>
                    </FormSelect>
                    <FormSelect id="entry-type" label="Entry type" value={entryType} onChange={setEntryType}>
                      <option>Pullback</option>
                      <option>Breakout</option>
                      <option>Market entry</option>
                    </FormSelect>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[var(--stratiq-line)] pt-3 sm:col-span-2">
                  <button
                    className="min-h-10 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-4 text-xs font-medium transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
                    onClick={() => navigate("/my-bots")}
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-4 text-xs font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
                    type="submit"
                  >
                    Next: Rules <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </form>
          </section>

          <aside className="grid min-w-0 grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-1" aria-label="Strategy information">
            <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4">
              <h2 className="m-0 text-sm font-semibold">Strategy preview</h2>
              <div className="mt-2 flex items-center justify-between gap-3 text-[10px] text-[var(--stratiq-muted)]">
                <span>{selectedSymbol} · {timeframe}</span>
                <span className="font-semibold text-[var(--stratiq-green)]">+2.34%</span>
              </div>
              <svg
                className="mt-2 h-[145px] w-full"
                viewBox="0 0 360 145"
                preserveAspectRatio="none"
                role="img"
                aria-label={`Illustrative ${selectedSymbol} price movement on the ${timeframe} timeframe`}
              >
                <g stroke="var(--stratiq-line)" strokeDasharray="3 4">
                  <line x1="0" y1="35" x2="360" y2="35" />
                  <line x1="0" y1="75" x2="360" y2="75" />
                  <line x1="0" y1="115" x2="360" y2="115" />
                </g>
                <path
                  d="M4 125 C30 115 35 103 58 105 S91 80 115 88 S155 75 177 66 S214 79 235 59 S265 70 286 43 S320 51 356 15"
                  fill="none"
                  stroke="var(--stratiq-accent)"
                  strokeLinecap="round"
                  strokeWidth="2.4"
                />
              </svg>
              <p className="mt-1 mb-0 text-[10px] text-[var(--stratiq-muted)]">{botStudioSampleData.sourceLabel}</p>
            </article>

            <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4">
              <h2 className="m-0 text-sm font-semibold">Expected performance (backtest)</h2>
              <p className="mt-1 mb-0 text-[10px] text-[var(--stratiq-muted)]">{selectedSymbol} · {timeframe} · Last 6 months</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <PerformanceMetric label="Total return" value={`+${botStudioSampleData.preview.totalReturn.toFixed(2)}%`} positive />
                <PerformanceMetric label="Win rate" value={`${botStudioSampleData.preview.winRate.toFixed(1)}%`} />
                <PerformanceMetric label="Profit factor" value={botStudioSampleData.preview.profitFactor.toFixed(2)} />
                <PerformanceMetric label="Max drawdown" value={`−${botStudioSampleData.preview.maxDrawdown.toFixed(2)}%`} negative />
              </div>
              <p className="mt-2 mb-0 text-[10px] leading-5 text-[var(--stratiq-muted)]">
                Illustrative results, not a forecast. This preview does not run a backtest.
              </p>
            </article>

            <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 md:col-span-2 xl:col-span-1">
              <h2 className="m-0 text-sm font-semibold">Next steps</h2>
              <ul className="mt-2 mb-0 list-none p-0">
                {[
                  "Choose a strategy",
                  "Set entry and exit rules",
                  "Configure risk controls",
                  "Backtest your bot",
                  "Deploy and start trading",
                ].map((item, index) => (
                  <li className={`flex items-center gap-2.5 border-b border-[var(--stratiq-line)] py-2 text-[11px] last:border-0 ${index === 0 ? "text-[var(--stratiq-text)]" : "text-[var(--stratiq-muted)]"}`} key={item}>
                    <span className={`grid size-[22px] shrink-0 place-items-center rounded-full border ${index === 0 ? "border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] text-[var(--stratiq-button-text)]" : "border-[var(--stratiq-muted)]"}`}>
                      {index === 0 ? <Check size={12} /> : <span className="sr-only">Not complete</span>}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <div className="flex items-start gap-2 rounded-lg border border-[var(--stratiq-accent-border)] bg-[var(--stratiq-accent-soft)] p-3 text-[10px] leading-5 text-[var(--stratiq-muted)] md:col-span-2 xl:col-span-1">
              <CircleHelp className="mt-0.5 shrink-0 text-[var(--stratiq-accent)]" size={14} />
              <p className="m-0">
                Strategy previews and account choices are examples only. No live market data, backtests or order execution are connected.
              </p>
            </div>
          </aside>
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

function FormSelect({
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
    <div className="min-w-0">
      <label className="mb-1.5 block text-[11px] font-semibold" htmlFor={id}>{label}</label>
      <select className={fieldClass} id={id} onChange={(event) => onChange(event.target.value)} value={value}>
        {children}
      </select>
    </div>
  )
}

function PerformanceMetric({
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
    <div className="rounded-lg border border-[var(--stratiq-line)] p-2.5">
      <p className="mb-1 text-[9px] text-[var(--stratiq-muted)]">{label}</p>
      <p className={`m-0 text-base font-bold ${positive ? "text-[var(--stratiq-green)]" : negative ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-text)]"}`}>
        {value}
      </p>
    </div>
  )
}
