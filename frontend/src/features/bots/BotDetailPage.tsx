import { Link, useParams } from "react-router-dom"
import { DataTable, Kpis, Panel, StatusLine, buttonClass, money } from "@/features/workspace/ui"
import { sampleTrades, tradeHeaders, useWorkspaceStore } from "@/features/workspace/workspace-store"

export function BotDetailPage() {
  const bots = useWorkspaceStore((state) => state.bots)
  const index = Number(useParams().botId)
  const bot = bots[Number.isFinite(index) ? index : 0] ?? bots[0]
  if (!bot) return <p className="text-[13px] text-[var(--stratiq-muted)]">No strategies yet.</p>

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-dashed border-[var(--stratiq-accent)] px-2 py-0.5 text-[11px]">{bot.status}</span>
        <span className="text-[13px] text-[var(--stratiq-muted)]">Strategy overview · simulated state</span>
        <Link className={buttonClass} to="/bot-studio">Edit strategy</Link>
      </div>
      <Kpis items={[
        ["Sample P/L", money(bot.profitLoss)],
        ["Trades", "18"],
        ["Win rate", "61%"],
        ["Max drawdown", "3.2%"],
      ]} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Strategy summary">
          <b>{bot.name}</b>
          <p className="text-[13px] text-[var(--stratiq-muted)]">{bot.instrument} · {bot.type} · {bot.timeframe}</p>
          <div className="rounded-md border-l-[3px] border-[var(--stratiq-accent)] bg-[var(--stratiq-accent-soft)] px-3 py-3 text-[13px]">
            Entry: RSI pullback with trend filter. Exit: stop loss, take profit or invalidation condition.
          </div>
        </Panel>
        <Panel title="Risk settings">
          <StatusLine label="Risk per trade" value="1%" />
          <StatusLine label="Daily loss limit" value="3%" />
          <StatusLine label="Max open positions" value="1" />
        </Panel>
      </div>
      <Panel title="Activity and trade history">
        <DataTable
          headers={[...tradeHeaders]}
          rows={sampleTrades.slice(0, 3).map((trade) => [
            trade[0], trade[1], trade[2], trade[3], trade[4], trade[5], money(trade[6]), trade[7],
          ])}
        />
      </Panel>
    </>
  )
}
