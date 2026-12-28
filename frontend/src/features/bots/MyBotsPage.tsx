import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  AlertTriangle,
  Bot,
  CirclePause,
  CirclePlay,
  MoreHorizontal,
  Plus,
  Radio,
} from "lucide-react"
import { botStatuses, myBotsSampleData, type BotStatus } from "@/features/bots/my-bots-sample-data"

type BotFilter = "All" | BotStatus

const statusStyles: Record<BotStatus, string> = {
  Running: "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]",
  Paused: "bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]",
  Draft: "bg-[var(--stratiq-raised)] text-[var(--stratiq-muted)]",
  Testing: "bg-[var(--stratiq-accent-soft)] text-[var(--stratiq-accent)]",
  Stopped: "bg-[var(--stratiq-raised)] text-[var(--stratiq-muted)]",
  Error: "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]",
}

const formatProfitLoss = (value: number) =>
  `${value < 0 ? "−" : "+"}$${Math.abs(value).toFixed(2)}`

function SummaryCard({
  label,
  value,
  icon: Icon,
  iconClass,
}: {
  label: string
  value: number
  icon: typeof Bot
  iconClass: string
}) {
  return (
    <article className="flex min-w-0 items-center gap-3 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-3.5 sm:gap-3.5 sm:p-4.5">
      <span className={`grid size-10 shrink-0 place-items-center rounded-lg sm:size-12 ${iconClass}`}>
        <Icon size={20} strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <p className="mb-0.5 text-[10px] text-[var(--stratiq-muted)] sm:text-xs">{label}</p>
        <p className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[26px]">{value}</p>
      </div>
    </article>
  )
}

export function MyBotsPage() {
  const [filter, setFilter] = useState<BotFilter>("All")
  const [notice, setNotice] = useState("")
  const { bots } = myBotsSampleData

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const countByStatus = (status: BotStatus) => bots.filter((bot) => bot.status === status).length
  const runningCount = countByStatus("Running")
  const pausedCount = countByStatus("Paused")
  const attentionCount = countByStatus("Error")
  const visibleBots = filter === "All" ? bots : bots.filter((bot) => bot.status === filter)
  const announce = (message: string) => setNotice(message)

  const filters: { label: BotFilter; count: number }[] = [
    { label: "All", count: bots.length },
    ...botStatuses.map((status) => ({ label: status, count: countByStatus(status) })),
  ]

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1550px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">My Bots</h1>
            <p className="mt-1.5 mb-0 text-xs text-[var(--stratiq-muted)]">
              Create, monitor and manage your trading bots.
            </p>
          </div>
          <Link
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3.5 text-xs font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--stratiq-accent)]"
            to="/bot-studio"
          >
            <Plus size={16} /> Create a bot
          </Link>
        </div>

        <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Bot summary">
          <SummaryCard
            label="Total bots"
            value={bots.length}
            icon={Bot}
            iconClass="bg-[var(--stratiq-raised)] text-[var(--stratiq-accent)]"
          />
          <SummaryCard
            label="Running"
            value={runningCount}
            icon={CirclePlay}
            iconClass="bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]"
          />
          <SummaryCard
            label="Paused"
            value={pausedCount}
            icon={CirclePause}
            iconClass="bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]"
          />
          <SummaryCard
            label="Need attention"
            value={attentionCount}
            icon={AlertTriangle}
            iconClass="bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]"
          />
        </section>

        <div className="mb-4 flex max-w-full flex-wrap gap-1.5 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-1.5" role="group" aria-label="Filter bots by status">
          {filters.map(({ label, count }) => (
            <button
              aria-pressed={filter === label}
              className={`min-h-9 rounded-lg px-3 text-[11px] transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--stratiq-accent)] ${
                filter === label
                  ? "bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)]"
                  : "text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)]"
              }`}
              key={label}
              onClick={() => setFilter(label)}
              type="button"
            >
              {label} ({count})
            </button>
          ))}
        </div>

        <section className="overflow-hidden rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)]" aria-label="Bots">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <caption className="sr-only">Trading bots and their simulated status and performance</caption>
              <thead>
                <tr className="bg-[var(--stratiq-raised)] text-[10px] font-medium text-[var(--stratiq-muted)]">
                  <th className="px-3.5 py-3.5 font-medium sm:px-4">Bot</th>
                  <th className="px-3.5 py-3.5 font-medium sm:px-4">Instrument</th>
                  <th className="px-3.5 py-3.5 font-medium sm:px-4">Strategy</th>
                  <th className="px-3.5 py-3.5 font-medium sm:px-4">Timeframe</th>
                  <th className="px-3.5 py-3.5 font-medium sm:px-4">Status</th>
                  <th className="px-3.5 py-3.5 text-right font-medium sm:px-4">Sample P/L</th>
                  <th className="px-3.5 py-3.5 font-medium sm:px-4">Account</th>
                  <th className="px-3.5 py-3.5 font-medium sm:px-4">Last activity</th>
                  <th className="px-3.5 py-3.5 text-right font-medium sm:px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleBots.length > 0 ? (
                  visibleBots.map((bot) => (
                    <tr className="border-t border-[var(--stratiq-line)] text-xs" key={bot.name}>
                      <td className="px-3.5 py-3.5 font-semibold sm:px-4">{bot.name}</td>
                      <td className="px-3.5 py-3.5 text-[var(--stratiq-muted)] sm:px-4">{bot.instrument}</td>
                      <td className="px-3.5 py-3.5 text-[var(--stratiq-muted)] sm:px-4">{bot.strategy}</td>
                      <td className="px-3.5 py-3.5 text-[var(--stratiq-muted)] sm:px-4">{bot.timeframe}</td>
                      <td className="px-3.5 py-3.5 sm:px-4">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[bot.status]}`}>
                          <span className="size-1.5 rounded-full bg-current" />
                          {bot.status}
                        </span>
                      </td>
                      <td className={`px-3.5 py-3.5 text-right font-semibold sm:px-4 ${bot.profitLoss > 0 ? "text-[var(--stratiq-green)]" : bot.profitLoss < 0 ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-muted)]"}`}>
                        {formatProfitLoss(bot.profitLoss)}
                      </td>
                      <td className="px-3.5 py-3.5 sm:px-4">
                        <span>{bot.account}</span>
                        <span className="ml-1.5 rounded-full bg-[var(--stratiq-raised)] px-1.5 py-0.5 text-[9px] text-[var(--stratiq-muted)]">DEMO</span>
                      </td>
                      <td className="px-3.5 py-3.5 text-[var(--stratiq-muted)] sm:px-4">{bot.lastActivity}</td>
                      <td className="px-3.5 py-3.5 text-right sm:px-4">
                        <button
                          aria-label={`Actions for ${bot.name}`}
                          className="inline-grid size-8 place-items-center rounded-full border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] text-[var(--stratiq-text)] transition hover:border-[var(--stratiq-accent-border)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                          onClick={() => announce(`Bot controls for ${bot.name} aren’t connected in this preview.`)}
                          type="button"
                        >
                          <MoreHorizontal size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="px-4 py-10 text-center text-xs text-[var(--stratiq-muted)]" colSpan={9}>
                      No bots in this state.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-start gap-2 border-t border-[var(--stratiq-line)] px-4 py-3.5 text-[10px] leading-5 text-[var(--stratiq-muted)]">
            <Radio className="mt-0.5 shrink-0 text-[var(--stratiq-accent)]" size={14} />
            <p className="m-0">{myBotsSampleData.sourceLabel}</p>
          </div>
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
