import { useState } from "react"
import { Link } from "react-router-dom"
import {
  Activity,
  ArrowUpRight,
  Bot,
  ChevronRight,
  CircleDollarSign,
  Plus,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import {
  dashboardSampleData,
  type PerformancePeriod,
  type PerformancePoint,
} from "@/features/dashboard/dashboard-sample-data"

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value)

const cardClass =
  "min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[18px]"

const performanceByPeriod: Record<PerformancePeriod, PerformancePoint[]> =
  dashboardSampleData.performance

function SummaryCard({
  label,
  value,
  note,
  icon: Icon,
  valueTone,
}: {
  label: string
  value: string
  note: React.ReactNode
  icon: typeof CircleDollarSign
  valueTone?: "positive"
}) {
  return (
    <article className={cardClass}>
      <div className="flex items-center justify-between gap-2">
        <p className="m-0 text-[11px] text-[var(--stratiq-muted)]">{label}</p>
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--stratiq-raised)] text-[var(--stratiq-accent)]">
          <Icon size={16} strokeWidth={1.8} />
        </span>
      </div>
      <p className={`my-2 text-[23px] leading-tight font-bold tracking-[-.045em] sm:text-[26px] ${valueTone === "positive" ? "text-[var(--stratiq-green)]" : "text-[var(--stratiq-text)]"}`}>
        {value}
      </p>
      <div className="text-[10px] leading-5 text-[var(--stratiq-muted)]">{note}</div>
    </article>
  )
}

function PerformanceTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 py-2 shadow-lg">
      <p className="mb-1 text-[10px] text-[var(--stratiq-muted)]">{label}</p>
      <p className="m-0 text-xs font-semibold text-[var(--stratiq-text)]">{formatCurrency(payload[0].value)}</p>
    </div>
  )
}

export function DashboardPage() {
  const [period, setPeriod] = useState<PerformancePeriod>("30D")
  const { summary, bots, activity, risk } = dashboardSampleData
  const dailyLossPercent = Math.round((risk.dailyLoss / risk.dailyLossLimit) * 100)

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1450px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[.13em] text-[var(--stratiq-subtle)]">Your trading workspace</p>
            <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[25px]">Good evening, Emmanuel</h1>
            <p className="mt-1.5 mb-0 text-xs text-[var(--stratiq-muted)]">Here’s what’s happening with your trading activity.</p>
          </div>
          <Link
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3.5 text-xs font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--stratiq-accent)]"
            to="/bot-studio"
          >
            <Plus size={16} /> Create a bot
          </Link>
        </div>

        <section className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Performance summary">
          <SummaryCard
            label="Total portfolio value"
            value={formatCurrency(summary.portfolioValue)}
            note={<><span className="font-semibold text-[var(--stratiq-green)]"><ArrowUpRight className="mr-0.5 inline" size={13} />{summary.monthlyChange.toFixed(2)}%</span> this month</>}
            icon={CircleDollarSign}
          />
          <SummaryCard
            label="Total profit / loss"
            value={`+${formatCurrency(summary.totalProfitLoss)}`}
            note={<><span className="font-semibold text-[var(--stratiq-green)]"><ArrowUpRight className="mr-0.5 inline" size={13} />{summary.weeklyChange.toFixed(2)}%</span> this week</>}
            icon={TrendingUp}
            valueTone="positive"
          />
          <SummaryCard
            label="Active bots"
            value={`${summary.activeBots} / ${summary.totalBots}`}
            note={`${summary.pausedBots} bots currently paused`}
            icon={Bot}
          />
          <SummaryCard
            label="Win rate"
            value={`${summary.winRate.toFixed(1)}%`}
            note={<><span className="font-semibold text-[var(--stratiq-green)]"><ArrowUpRight className="mr-0.5 inline" size={13} />{summary.winRateChange.toFixed(1)}%</span> vs last month</>}
            icon={Target}
          />
        </section>

        <section className="mb-4 grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[1.6fr_1fr]">
          <article className={cardClass}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="m-0 text-[13px] font-semibold">Portfolio performance</h2>
              <label className="sr-only" htmlFor="portfolio-period">Portfolio chart period</label>
              <select
                className="min-h-8 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] px-2.5 text-[10px] text-[var(--stratiq-muted)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--stratiq-accent)]"
                id="portfolio-period"
                value={period}
                onChange={(event) => setPeriod(event.target.value as PerformancePeriod)}
              >
                <option value="7D">Last 7 days</option>
                <option value="30D">Last 30 days</option>
                <option value="90D">Last 90 days</option>
              </select>
            </div>
            <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-[25px] font-bold tracking-[-.045em]">{formatCurrency(summary.portfolioValue)}</span>
              <span className="text-[10px] font-semibold text-[var(--stratiq-green)]">
                <ArrowUpRight className="mr-0.5 inline" size={13} /> +{summary.monthlyChange.toFixed(2)}%
              </span>
            </div>
            <div className="h-[190px] min-w-0" role="img" aria-label={`Illustrative portfolio value over the last ${period === "7D" ? "7 days" : period === "30D" ? "30 days" : "90 days"}`}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceByPeriod[period]} margin={{ top: 8, right: 6, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="portfolio-fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="var(--stratiq-accent)" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="var(--stratiq-accent)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="var(--stratiq-line)" strokeDasharray="3 5" />
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--stratiq-subtle)", fontSize: 9 }}
                    tickMargin={9}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--stratiq-subtle)", fontSize: 9 }}
                    tickFormatter={(value: number) => `$${(value / 1000).toFixed(1)}k`}
                    domain={["dataMin - 150", "dataMax + 150"]}
                    width={45}
                  />
                  <Tooltip content={<PerformanceTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="var(--stratiq-accent)"
                    strokeWidth={2.5}
                    fill="url(#portfolio-fill)"
                    activeDot={{ r: 4, fill: "var(--stratiq-accent)", stroke: "var(--stratiq-surface)", strokeWidth: 2 }}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[9px] text-[var(--stratiq-muted)]">
              <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-[var(--stratiq-accent)]" />Portfolio value</span>
              <span>{dashboardSampleData.sourceLabel}</span>
            </div>
          </article>

          <article className={cardClass}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="m-0 text-[13px] font-semibold">Your bots</h2>
              <Link className="inline-flex items-center gap-1 text-[10px] font-medium text-[var(--stratiq-accent)] hover:underline" to="/my-bots">
                View all <ChevronRight size={13} />
              </Link>
            </div>
            <div className="space-y-2.5">
              {bots.map((bot) => (
                <div className="flex min-w-0 items-center justify-between gap-2.5 rounded-lg bg-[var(--stratiq-raised)] px-3 py-3" key={bot.name}>
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] text-[var(--stratiq-accent)]">
                      <Bot size={15} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[11px] font-semibold">{bot.name}</span>
                      <span className="mt-1 block truncate text-[9px] text-[var(--stratiq-muted)]">{bot.instrument} · {bot.strategy}</span>
                    </span>
                  </div>
                  <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-medium ${bot.status === "Running" ? "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]" : "bg-[var(--stratiq-raised)] text-[var(--stratiq-muted)]"}`}>
                    <span className={`size-1.5 rounded-full ${bot.status === "Running" ? "bg-[var(--stratiq-green)]" : "bg-[var(--stratiq-subtle)]"}`} />
                    {bot.status}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1fr]">
          <article className={`${cardClass} overflow-hidden`}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="m-0 text-[13px] font-semibold">Recent activity</h2>
              <Link className="inline-flex items-center gap-1 text-[10px] font-medium text-[var(--stratiq-accent)] hover:underline" to="/trading-journal">
                View journal <ChevronRight size={13} />
              </Link>
            </div>
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="text-[8px] font-medium uppercase tracking-[.06em] text-[var(--stratiq-muted)] sm:text-[9px]">
                  <th className="w-[42%] pb-2 pl-1 pr-1 font-medium">Bot / instrument</th>
                  <th className="w-[13%] pb-2 px-1 font-medium">Type</th>
                  <th className="w-[25%] pb-2 px-1 font-medium">Date</th>
                  <th className="w-[20%] pb-2 pl-1 pr-0 text-right font-medium">Result</th>
                </tr>
              </thead>
              <tbody>
                {activity.map((trade, index) => (
                  <tr className="border-t border-[var(--stratiq-line)] text-[9px] sm:text-[10px]" key={`${trade.bot}-${trade.date}-${index}`}>
                    <td className="py-3 pl-1 pr-1">
                      <span className="block break-words font-medium">{trade.bot}</span>
                      <span className="mt-0.5 block text-[9px] text-[var(--stratiq-muted)]">{trade.instrument}</span>
                    </td>
                    <td className="break-words px-1 py-3 text-[var(--stratiq-muted)]">{trade.type}</td>
                    <td className="break-words px-1 py-3 text-[var(--stratiq-muted)]">{trade.date}</td>
                    <td className={`break-words py-3 pl-1 pr-0 text-right font-semibold ${trade.result >= 0 ? "text-[var(--stratiq-green)]" : "text-[var(--stratiq-red)]"}`}>
                      {trade.result >= 0 ? "+" : "−"}{formatCurrency(Math.abs(trade.result))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>

          <article className={cardClass}>
            <div className="mb-1 flex items-center justify-between gap-3">
              <h2 className="m-0 text-[13px] font-semibold">Risk overview</h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--stratiq-green-soft)] px-2 py-1 text-[9px] font-medium text-[var(--stratiq-green)]">
                <ShieldCheck size={12} /> Within limits
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--stratiq-line)] py-3 text-[10px]">
              <span className="text-[var(--stratiq-muted)]">Daily loss limit</span>
              <strong className="font-semibold">{formatCurrency(risk.dailyLoss)} / {formatCurrency(risk.dailyLossLimit)}</strong>
            </div>
            <div className="pb-1 pt-2">
              <div className="mb-1 flex justify-between text-[9px] text-[var(--stratiq-muted)]">
                <span>Daily loss used</span><span>{dailyLossPercent}%</span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-[var(--stratiq-raised)]"
                role="progressbar"
                aria-label="Daily loss limit used"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={dailyLossPercent}
              >
                <div className="h-full rounded-full bg-[var(--stratiq-accent)]" style={{ width: `${dailyLossPercent}%` }} />
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--stratiq-line)] py-3 text-[10px]">
              <span className="text-[var(--stratiq-muted)]">Open positions</span>
              <strong className="font-semibold">{risk.openPositions} / {risk.maxOpenPositions}</strong>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-[var(--stratiq-line)] py-3 text-[10px]">
              <span className="text-[var(--stratiq-muted)]">Exposure</span>
              <strong className="font-semibold">{risk.exposurePercent}%</strong>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 text-[10px]">
              <span className="text-[var(--stratiq-muted)]">Account connection</span>
              <strong className="inline-flex items-center gap-1.5 font-semibold text-[var(--stratiq-green)]">
                <span className="size-1.5 rounded-full bg-[var(--stratiq-green)]" /> {risk.accountConnection}
              </strong>
            </div>
          </article>
        </section>

        <div className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 py-2.5 text-[10px] leading-5 text-[var(--stratiq-muted)]">
          <Activity className="mt-0.5 shrink-0 text-[var(--stratiq-accent)]" size={14} />
          <p className="m-0">Dashboard figures shown here are illustrative sample data, not live account or trading activity. STRATIQ does not execute trades in this demo.</p>
        </div>
      </div>
    </main>
  )
}
