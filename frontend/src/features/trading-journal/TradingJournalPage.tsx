import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react"
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CircleDollarSign,
  FileText,
  Pencil,
  Plus,
  Trophy,
} from "lucide-react"
import {
  tradingJournalSampleData,
  type JournalNote,
  type JournalTrade,
} from "@/features/trading-journal/trading-journal-sample-data"

type PerformanceTab = keyof typeof tradingJournalSampleData.performancePaths
type JournalDialog = "trade" | "note" | null

const performanceTabs: PerformanceTab[] = ["Cumulative P/L", "Daily P/L", "Trade Count"]
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const instrumentOptions = ["XAUUSD", "EURUSD", "GBPUSD", "US500"]

const fieldClass =
  "min-h-10 w-full rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] px-3 text-xs text-[var(--stratiq-text)] outline-none focus:border-[var(--stratiq-accent)] focus:ring-2 focus:ring-[var(--stratiq-accent-soft)]"

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`

const displayDate = (date: Date) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date)

const formatMoney = (value: number) =>
  `${value < 0 ? "−" : "+"}$${Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`

export function TradingJournalPage() {
  const [monthDate, setMonthDate] = useState(new Date(2026, 11, 1))
  const [selectedDate, setSelectedDate] = useState("2026-12-22")
  const [instrument, setInstrument] = useState("All instruments")
  const [performanceTab, setPerformanceTab] = useState<PerformanceTab>("Cumulative P/L")
  const [trades, setTrades] = useState<JournalTrade[]>([...tradingJournalSampleData.trades])
  const [manualTrades, setManualTrades] = useState<JournalTrade[]>([])
  const [notes, setNotes] = useState<JournalNote[]>([...tradingJournalSampleData.notes])
  const [dialog, setDialog] = useState<JournalDialog>(null)
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const [noteDraft, setNoteDraft] = useState("")
  const [notice, setNotice] = useState("")
  const [tradeError, setTradeError] = useState("")
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { kpis, calendarMarkers, tradeTags, sourceLabel } = tradingJournalSampleData

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  useEffect(() => {
    const element = dialogRef.current
    if (!element) return
    if (dialog && !element.open) element.showModal()
    if (!dialog && element.open) element.close()
  }, [dialog])

  const visibleTrades = useMemo(
    () => trades.filter((trade) => trade.date === selectedDate && (instrument === "All instruments" || trade.instrument === instrument)),
    [instrument, selectedDate, trades],
  )

  const year = monthDate.getFullYear()
  const month = monthDate.getMonth()
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(monthDate)
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7
  const dayCount = new Date(year, month + 1, 0).getDate()
  const calendarCells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: dayCount }, (_, index) => index + 1),
  ]
  const selectedDateTitle = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${selectedDate}T12:00:00`))
  const manualProfitLoss = manualTrades.reduce((total, trade) => total + trade.profitLoss, 0)
  const manualWins = manualTrades.filter((trade) => trade.profitLoss > 0).length
  const journalTotal = kpis.totalTrades + manualTrades.length
  const journalWinRate = ((kpis.wins + manualWins) / journalTotal) * 100
  const journalProfitLoss = kpis.totalProfitLoss + manualProfitLoss
  const circleLength = 2 * Math.PI * 57

  const notify = (message: string) => setNotice(message)
  const changeMonth = (offset: number) => {
    const nextMonth = new Date(year, month + offset, 1)
    setMonthDate(nextMonth)
    setSelectedDate(dateKey(nextMonth))
  }

  const handleTradeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const entry = Number(formData.get("entry"))
    const exit = Number(formData.get("exit"))
    const profitLoss = Number(formData.get("profitLoss"))
    const strategy = String(formData.get("strategy") ?? "").trim()
    if (!strategy || !Number.isFinite(entry) || !Number.isFinite(exit) || !Number.isFinite(profitLoss)) {
      setTradeError("Enter a strategy, entry price, exit price and valid P/L.")
      return
    }

    const now = new Date()
    const tradeDate = dateKey(now)
    const direction = String(formData.get("direction")) as JournalTrade["type"]
    const newTrade: JournalTrade = {
      id: `manual-${Date.now()}`,
      date: tradeDate,
      time: "Now",
      instrument: String(formData.get("instrument")),
      strategy,
      type: direction,
      entry: entry.toLocaleString("en-US", { maximumFractionDigits: 4 }),
      exit: exit.toLocaleString("en-US", { maximumFractionDigits: 4 }),
      profitLoss,
      tag: "Manual",
      note: String(formData.get("tradeNote") ?? "").trim(),
    }
    setTrades((current) => [newTrade, ...current])
    setManualTrades((current) => [newTrade, ...current])
    setMonthDate(new Date(now.getFullYear(), now.getMonth(), 1))
    setSelectedDate(tradeDate)
    setInstrument("All instruments")
    setTradeError("")
    setDialog(null)
    event.currentTarget.reset()
    notify("Trade added to this prototype journal.")
  }

  const openNoteDialog = (note?: JournalNote) => {
    setEditingNoteId(note?.id ?? null)
    setNoteDraft(note?.text ?? "")
    setDialog("note")
  }

  const handleNoteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = noteDraft.trim()
    if (!text) return
    if (editingNoteId) {
      setNotes((current) => current.map((note) => note.id === editingNoteId ? { ...note, text } : note))
      notify("Journal note updated in this preview.")
    } else {
      setNotes((current) => [{ id: `note-${Date.now()}`, date: displayDate(new Date()), text }, ...current])
      notify("Journal note added to this preview.")
    }
    setEditingNoteId(null)
    setDialog(null)
  }

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1650px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">Trading Journal</h1>
            <p className="mt-1.5 mb-0 text-xs text-[var(--stratiq-muted)]">
              Record, review and learn from every trade to improve your performance.
            </p>
          </div>
          <button
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3.5 text-xs font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
            onClick={() => {
              setTradeError("")
              setDialog("trade")
            }}
            type="button"
          >
            <Plus size={15} /> Add trade
          </button>
        </div>

        <section className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5" aria-label="Journal metrics">
          <JournalKpi label="Total P/L" value={formatMoney(journalProfitLoss)} note={`+${kpis.profitChangePercent.toFixed(2)}%`} icon={CircleDollarSign} tone="positive" />
          <JournalKpi label="Win rate" value={`${journalWinRate.toFixed(1)}%`} note={`${kpis.wins + manualWins} / ${journalTotal} trades`} icon={Trophy} />
          <JournalKpi label="Avg. win" value={formatMoney(kpis.averageWin)} icon={ArrowUpRight} tone="positive" />
          <JournalKpi label="Avg. loss" value={formatMoney(kpis.averageLoss)} icon={ArrowDownRight} tone="negative" />
          <JournalKpi label="Total trades" value={String(journalTotal)} icon={BookOpen} />
        </section>

        <section className="mb-4 grid min-w-0 grid-cols-1 gap-3.5 xl:grid-cols-[minmax(270px,.75fr)_minmax(0,1.9fr)]">
          <article className="rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h2 className="m-0 text-sm font-semibold">Trade Calendar</h2>
              <span className="text-[var(--stratiq-muted)]" title="Marked days have illustrative trade activity">ⓘ</span>
            </div>
            <div className="my-2 flex items-center justify-between">
              <button
                aria-label="Previous month"
                className="grid size-8 place-items-center rounded-lg text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                onClick={() => changeMonth(-1)}
                type="button"
              >
                <ArrowLeft size={15} />
              </button>
              <strong className="text-xs">{monthLabel}</strong>
              <button
                aria-label="Next month"
                className="grid size-8 place-items-center rounded-lg text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                onClick={() => changeMonth(1)}
                type="button"
              >
                <ArrowRight size={15} />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center" role="group" aria-label={monthLabel}>
              {weekdays.map((day) => (
                <span className="py-1 text-[9px] font-medium text-[var(--stratiq-muted)]" key={day}>{day}</span>
              ))}
              {calendarCells.map((day, index) => {
                if (day === null) return <span className="min-h-9" key={`empty-${index}`} aria-hidden="true" />
                const key = dateKey(new Date(year, month, day))
                const marker = calendarMarkers[key]
                const selected = selectedDate === key
                const tradeCount = trades.filter((trade) => trade.date === key).length
                return (
                  <button
                    aria-label={`${new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date(year, month, day))}${tradeCount ? `, ${tradeCount} sample trades` : ""}${selected ? ", selected" : ""}`}
                    aria-pressed={selected}
                    className={`relative grid min-h-9 place-items-center rounded-lg border text-[10px] transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--stratiq-accent)] ${
                      selected
                        ? "border-[var(--stratiq-accent)] bg-[var(--stratiq-raised)]"
                        : "border-transparent hover:border-[var(--stratiq-line)] hover:bg-[var(--stratiq-raised)]"
                    }`}
                    key={key}
                    onClick={() => setSelectedDate(key)}
                    type="button"
                  >
                    {day}
                    {marker && (
                      <span
                        className={`absolute bottom-1 size-1 rounded-full ${marker === "loss" ? "bg-[var(--stratiq-red)]" : "bg-[var(--stratiq-green)]"}`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </article>

          <article className="min-w-0 overflow-hidden rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)]">
            <div className="flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="m-0 text-sm font-semibold">Trades on {selectedDateTitle}</h2>
                <p className="mt-1 mb-0 text-[9px] text-[var(--stratiq-muted)]">Select a date on the calendar to review its trades.</p>
              </div>
              <label className="sr-only" htmlFor="journal-instrument">Filter trades by instrument</label>
              <select
                className="min-h-9 max-w-full rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] px-2.5 text-[10px] text-[var(--stratiq-text)] outline-none focus:border-[var(--stratiq-accent)]"
                id="journal-instrument"
                onChange={(event) => setInstrument(event.target.value)}
                value={instrument}
              >
                <option>All instruments</option>
                {instrumentOptions.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse text-left">
                <caption className="sr-only">Trades for {selectedDateTitle}</caption>
                <thead>
                  <tr className="bg-[var(--stratiq-raised)] text-[9px] text-[var(--stratiq-muted)]">
                    {["Time", "Instrument", "Strategy", "Type", "Entry", "Exit", "P/L", "Tags", "Notes"].map((header) => (
                      <th className="whitespace-nowrap px-2.5 py-2.5 font-medium" key={header}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visibleTrades.length ? visibleTrades.map((trade) => (
                    <tr className="border-b border-[var(--stratiq-line)] text-[10px] last:border-0" key={trade.id}>
                      <td className="px-2.5 py-3 text-[var(--stratiq-muted)]">{trade.time}</td>
                      <td className="px-2.5 py-3 font-medium">{trade.instrument}</td>
                      <td className="px-2.5 py-3 text-[var(--stratiq-muted)]">{trade.strategy}</td>
                      <td className="px-2.5 py-3">
                        <span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${trade.type === "BUY" ? "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]" : "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]"}`}>
                          {trade.type}
                        </span>
                      </td>
                      <td className="px-2.5 py-3 text-[var(--stratiq-muted)]">{trade.entry}</td>
                      <td className="px-2.5 py-3 text-[var(--stratiq-muted)]">{trade.exit}</td>
                      <td className={`px-2.5 py-3 font-semibold ${trade.profitLoss < 0 ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-green)]"}`}>
                        {formatMoney(trade.profitLoss)}
                      </td>
                      <td className="px-2.5 py-3">
                        <span className={`rounded-full px-2 py-1 text-[9px] ${tagClass(trade.tag)}`}>{trade.tag}</span>
                      </td>
                      <td className="px-2.5 py-3">
                        <button
                          aria-label={`Read note for ${trade.instrument} trade at ${trade.time}`}
                          className="grid size-7 place-items-center rounded-full bg-[var(--stratiq-raised)] text-[var(--stratiq-muted)] hover:text-[var(--stratiq-text)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                          onClick={() => notify(trade.note || "No note was saved for this trade.")}
                          type="button"
                        >
                          <FileText size={13} />
                        </button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td className="px-4 py-10 text-center text-xs text-[var(--stratiq-muted)]" colSpan={9}>
                        No trades match this date and instrument filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="m-0 border-t border-[var(--stratiq-line)] px-4 py-2.5 text-[9px] text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </article>
        </section>

        <section className="mb-4 grid min-w-0 grid-cols-1 gap-3.5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4">
            <div className="mb-2 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
              <h2 className="m-0 text-sm font-semibold">Performance Overview</h2>
              <div className="flex max-w-full flex-wrap gap-1 rounded-full bg-[var(--stratiq-raised)] p-1" role="group" aria-label="Journal performance chart">
                {performanceTabs.map((tab) => (
                  <button
                    aria-pressed={performanceTab === tab}
                    className={`min-h-7 rounded-full px-2 text-[8px] transition focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)] ${
                      performanceTab === tab
                        ? "bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)]"
                        : "text-[var(--stratiq-muted)] hover:text-[var(--stratiq-text)]"
                    }`}
                    key={tab}
                    onClick={() => setPerformanceTab(tab)}
                    type="button"
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <svg className="h-[165px] w-full" viewBox="0 0 480 180" preserveAspectRatio="none" role="img" aria-label={`Illustrative ${performanceTab} chart`}>
              <g stroke="var(--stratiq-line)" strokeDasharray="3 4">
                {[25, 65, 105, 145].map((y) => <line key={y} x1="0" y1={y} x2="480" y2={y} />)}
              </g>
              <path
                d={tradingJournalSampleData.performancePaths[performanceTab]}
                fill="none"
                stroke={performanceTab === "Daily P/L" ? "var(--stratiq-accent)" : performanceTab === "Trade Count" ? "var(--stratiq-amber)" : "var(--stratiq-green)"}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex justify-between text-[8px] text-[var(--stratiq-muted)]">
              <span>Dec 1</span><span>Dec 5</span><span>Dec 9</span><span>Dec 13</span><span>Dec 17</span><span>Dec 21</span>
            </div>
            <p className="mt-2 mb-0 text-[9px] text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </article>

          <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4">
            <h2 className="mb-3 text-sm font-semibold">Trade Tags</h2>
            <div className="grid min-w-0 grid-cols-1 items-center gap-2 sm:grid-cols-[145px_minmax(0,1fr)] xl:grid-cols-1 2xl:grid-cols-[145px_minmax(0,1fr)]">
              <svg className="mx-auto w-[145px]" viewBox="0 0 160 160" role="img" aria-label={`${journalTotal} sample journal trades by tag`}>
                <circle cx="80" cy="80" r="57" fill="none" stroke="var(--stratiq-line)" strokeWidth="19" />
                {tradeTags.map((tag, index) => {
                  const length = circleLength * tag.percent / 100
                  const offset = tradeTags
                    .slice(0, index)
                    .reduce((total, previousTag) => total + circleLength * previousTag.percent / 100, 0)
                  return (
                    <circle
                      cx="80"
                      cy="80"
                      r="57"
                      fill="none"
                      key={tag.label}
                      stroke={tag.color}
                      strokeDasharray={`${length} ${circleLength}`}
                      strokeDashoffset={-offset}
                      strokeWidth="19"
                      transform="rotate(-90 80 80)"
                    />
                  )
                })}
                <text x="80" y="78" textAnchor="middle" fill="var(--stratiq-text)" fontSize="22" fontWeight="700">{journalTotal}</text>
                <text x="80" y="97" textAnchor="middle" fill="var(--stratiq-muted)" fontSize="10">Trades</text>
              </svg>
              <div className="min-w-0">
                {tradeTags.map((tag) => (
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--stratiq-line)] py-2 text-[9px] last:border-0" key={tag.label}>
                    <span className="flex min-w-0 items-center">
                      <span className="mr-1.5 size-2 shrink-0 rounded-full" style={{ backgroundColor: tag.color }} />
                      <span className="truncate">{tag.label}</span>
                    </span>
                    <strong className="shrink-0">{tag.percent}% ({tag.count})</strong>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-2 mb-0 text-[9px] text-[var(--stratiq-muted)]">{sourceLabel}</p>
          </article>

          <article className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4">
            <div className="mb-2 flex items-center gap-2">
              <h2 className="m-0 text-sm font-semibold">Journal Notes</h2>
            </div>
            <div className="max-h-[245px] space-y-2 overflow-y-auto">
              {notes.map((note) => (
                <article className="rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] p-3" key={note.id}>
                  <div className="flex items-start justify-between gap-2">
                    <strong className="text-[10px]">{note.date}</strong>
                    <button
                      aria-label={`Edit note from ${note.date}`}
                      className="grid size-7 shrink-0 place-items-center rounded-full text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-surface)] hover:text-[var(--stratiq-text)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                      onClick={() => openNoteDialog(note)}
                      type="button"
                    >
                      <Pencil size={12} />
                    </button>
                  </div>
                  <p className="mt-1 mb-0 text-[10px] leading-5 text-[var(--stratiq-muted)]">{note.text}</p>
                </article>
              ))}
            </div>
            <button
              className="mt-2 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 text-[10px] font-medium transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
              onClick={() => openNoteDialog()}
              type="button"
            >
              <Plus size={13} /> Add note
            </button>
          </article>
        </section>

        <p className="m-0 text-[9px] leading-5 text-[var(--stratiq-muted)]">{sourceLabel} Manually added trades and notes are temporary in this preview and aren’t saved to an account.</p>
      </div>

      <dialog
        className="w-[min(500px,calc(100%-2rem))] rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-0 text-[var(--stratiq-text)] shadow-2xl backdrop:bg-black/60"
        onClose={() => setDialog(null)}
        ref={dialogRef}
      >
        {dialog === "trade" ? (
          <div className="p-5">
            <h2 className="mb-4 text-lg font-semibold">Add trade</h2>
            <form className="space-y-3" onSubmit={handleTradeSubmit}>
              <FormField id="new-instrument" label="Instrument">
                <select className={fieldClass} defaultValue="XAUUSD" id="new-instrument" name="instrument">
                  {instrumentOptions.map((item) => <option key={item}>{item}</option>)}
                </select>
              </FormField>
              <FormField id="direction" label="Trade direction">
                <select className={fieldClass} defaultValue="BUY" id="direction" name="direction">
                  <option>BUY</option><option>SELL</option>
                </select>
              </FormField>
              <FormField id="new-strategy" label="Strategy">
                <input className={fieldClass} id="new-strategy" maxLength={60} name="strategy" placeholder="e.g. Trend Following" required />
              </FormField>
              <div className="grid grid-cols-2 gap-3">
                <FormField id="entry" label="Entry price">
                  <input className={fieldClass} id="entry" min="0" name="entry" required step="any" type="number" />
                </FormField>
                <FormField id="exit" label="Exit price">
                  <input className={fieldClass} id="exit" min="0" name="exit" required step="any" type="number" />
                </FormField>
              </div>
              <FormField id="profit-loss" label="Profit / Loss ($)">
                <input className={fieldClass} id="profit-loss" name="profitLoss" required step="any" type="number" />
              </FormField>
              <FormField id="trade-note" label="Notes">
                <textarea className={`${fieldClass} min-h-[72px] resize-y py-2.5`} id="trade-note" maxLength={500} name="tradeNote" placeholder="What went well? What could improve?" />
              </FormField>
              {tradeError && <p className="m-0 text-[10px] text-[var(--stratiq-red)]" role="alert">{tradeError}</p>}
              <div className="flex justify-end gap-2 pt-1">
                <button className="min-h-9 rounded-lg border border-[var(--stratiq-line)] px-3 text-xs" onClick={() => setDialog(null)} type="button">Cancel</button>
                <button className="min-h-9 rounded-lg bg-[var(--stratiq-accent)] px-3 text-xs font-semibold text-[var(--stratiq-button-text)]" type="submit">Save trade</button>
              </div>
            </form>
          </div>
        ) : dialog === "note" ? (
          <form className="p-5" onSubmit={handleNoteSubmit}>
            <h2 className="mb-4 text-lg font-semibold">{editingNoteId ? "Edit journal note" : "Add journal note"}</h2>
            <label className="mb-1.5 block text-[11px] font-medium" htmlFor="journal-note">Note</label>
            <textarea
              autoFocus
              className={`${fieldClass} min-h-[130px] resize-y py-2.5`}
              id="journal-note"
              maxLength={1000}
              onChange={(event) => setNoteDraft(event.target.value)}
              placeholder="What did you learn from your trading today?"
              required
              value={noteDraft}
            />
            <div className="mt-4 flex justify-end gap-2">
              <button className="min-h-9 rounded-lg border border-[var(--stratiq-line)] px-3 text-xs" onClick={() => setDialog(null)} type="button">Cancel</button>
              <button className="min-h-9 rounded-lg bg-[var(--stratiq-accent)] px-3 text-xs font-semibold text-[var(--stratiq-button-text)]" type="submit">Save note</button>
            </div>
          </form>
        ) : null}
      </dialog>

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

function JournalKpi({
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
  const iconStyle = tone === "positive"
    ? "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]"
    : tone === "negative"
      ? "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]"
      : label === "Win rate"
        ? "bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]"
        : "bg-[var(--stratiq-raised)] text-[var(--stratiq-accent)]"

  return (
    <article className="flex min-w-0 items-center gap-2 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-2.5 sm:gap-2.5 sm:p-3">
      <span className={`grid size-8 shrink-0 place-items-center rounded-lg sm:size-10 ${iconStyle}`}>
        <Icon size={17} />
      </span>
      <div className="min-w-0">
        <p className="mb-0.5 truncate text-[8px] text-[var(--stratiq-muted)] sm:text-[10px]">{label}</p>
        <p className={`m-0 truncate text-[14px] leading-tight font-bold sm:text-[18px] ${tone === "positive" ? "text-[var(--stratiq-green)]" : tone === "negative" ? "text-[var(--stratiq-red)]" : ""}`}>
          {value}
        </p>
        {note && <p className={`mt-0.5 mb-0 truncate text-[8px] sm:text-[9px] ${label === "Win rate" ? "text-[var(--stratiq-muted)]" : "text-[var(--stratiq-green)]"}`}>{note}</p>}
      </div>
    </article>
  )
}

function FormField({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] font-medium text-[var(--stratiq-muted)]" htmlFor={id}>{label}</label>
      {children}
    </div>
  )
}

function tagClass(tag: string) {
  if (tag === "Trend") return "bg-[var(--stratiq-accent-soft)] text-[var(--stratiq-accent)]"
  if (tag === "Reversal") return "bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]"
  if (tag === "Breakout") return "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]"
  if (tag === "Scalp") return "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]"
  return "bg-[var(--stratiq-raised)] text-[var(--stratiq-muted)]"
}
