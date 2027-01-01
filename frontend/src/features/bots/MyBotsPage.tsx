import { Link } from "react-router-dom"
import { Kpis, Panel, StatusLine, buttonClass, money, primaryButtonClass } from "@/features/workspace/ui"
import { useWorkspaceStore } from "@/features/workspace/workspace-store"

export function MyBotsPage() {
  const bots = useWorkspaceStore((state) => state.bots)
  const count = (status: string) => bots.filter((bot) => bot.status === status).length

  return (
    <>
      <Kpis items={[
        ["Total strategies", String(bots.length)],
        ["Running", String(count("Running"))],
        ["Paused", String(count("Paused"))],
        ["Needs attention", String(count("Error"))],
      ]} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13px] text-[var(--stratiq-muted)]">All strategy states are simulated. Live order execution is not enabled.</span>
        <Link className={primaryButtonClass} to="/bot-studio">Create strategy</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {bots.map((bot, index) => (
          <Panel key={`${bot.name}-${index}`} title={<span className="flex items-center justify-between gap-2"><b>{bot.name}</b><span className="rounded-full border border-dashed border-[var(--stratiq-accent)] px-2 py-0.5 text-[11px]">{bot.status}</span></span>}>
            <StatusLine label="Instrument" value={bot.instrument} />
            <StatusLine label="Strategy type" value={bot.type} />
            <StatusLine label="Timeframe" value={bot.timeframe} />
            <StatusLine label="Sample P/L" value={money(bot.profitLoss)} />
            <div className="mt-3 flex flex-wrap gap-2">
              <Link className={buttonClass} to={`/my-bots/${index}`}>View details</Link>
              <Link className={buttonClass} to="/bot-studio">Edit strategy</Link>
            </div>
          </Panel>
        ))}
      </div>
    </>
  )
}
