import { useState } from "react"
import { Link } from "react-router-dom"
import { Bars, DataTable, DetailTile, Dialog, EquityChart, Kpis, Notice, Panel, buttonClass, fieldClass, money, primaryButtonClass, useNotice } from "@/features/workspace/ui"
import { sampleTrades, tradeHeaders, useWorkspaceStore } from "@/features/workspace/workspace-store"

export function StrategyLabPage() {
  const bots = useWorkspaceStore((state) => state.bots)
  const { notice, say } = useNotice()
  const [from, setFrom] = useState("2025-01-01")
  const [to, setTo] = useState("2026-06-30")
  const [compareOpen, setCompareOpen] = useState(false)

  const run = () => {
    if (from >= to) {
      say("End date must be after start date")
      return
    }
    say("Sample backtest completed")
  }

  return (
    <>
      <Panel title="Backtest configuration">
        <div className="grid gap-3 lg:grid-cols-3">
          <div className="grid gap-2">
            <label className="grid gap-1 text-[13px]">Strategy<select className={fieldClass}>{bots.map((bot) => <option key={bot.name}>{bot.name}</option>)}</select></label>
            <label className="grid gap-1 text-[13px]">Instrument<select className={fieldClass}><option>EURUSD</option><option>GBPUSD</option><option>XAUUSD</option></select></label>
            <label className="grid gap-1 text-[13px]">Timeframe<select className={fieldClass}><option>M15</option><option>H1</option><option>H4</option></select></label>
          </div>
          <div className="grid gap-2">
            <label className="grid gap-1 text-[13px]">Start date<input className={fieldClass} id="from" type="date" value={from} onChange={(event) => setFrom(event.target.value)} /></label>
            <label className="grid gap-1 text-[13px]">End date<input className={fieldClass} id="to" type="date" value={to} onChange={(event) => setTo(event.target.value)} /></label>
            <label className="grid gap-1 text-[13px]">Starting capital<input className={fieldClass} type="number" defaultValue="10000" /></label>
          </div>
          <div className="grid gap-2">
            <label className="grid gap-1 text-[13px]">Spread (pips)<input className={fieldClass} type="number" defaultValue="0.8" /></label>
            <label className="grid gap-1 text-[13px]">Commission / lot<input className={fieldClass} type="number" defaultValue="3" /></label>
            <label className="grid gap-1 text-[13px]">Slippage (pips)<input className={fieldClass} type="number" defaultValue="0.2" /></label>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className={primaryButtonClass} onClick={run} type="button">Run sample backtest</button>
          <button className={buttonClass} onClick={() => setCompareOpen(true)} type="button">Compare strategies</button>
          <Link className={buttonClass} to="/bot-studio">Edit strategy</Link>
        </div>
        <p className="mb-0 text-[11px] text-[var(--stratiq-muted)]">Illustrative output only. A real backtest requires historical market data and realistic execution-cost modelling.</p>
      </Panel>
      <Kpis items={[
        ["Net return", "2.4%"],
        ["Profit factor", "1.62"],
        ["Max drawdown", "4.1%"],
        ["Win rate", "58%"],
        ["Total trades", "5"],
        ["Average R", "1.4R"],
      ]} />
      <EquityChart title="Illustrative equity curve" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Bars title="Monthly performance" rows={[["Jan", 60], ["Feb", -40], ["Mar", 220]]} />
        <Bars title="Drawdown profile" rows={[["Peak 1", -90], ["Peak 2", -140], ["Peak 3", -72]]} />
        <Panel title="Trade distribution">
          <div className="grid gap-3 sm:grid-cols-3">
            <DetailTile label="Winning trades" value={<span className="text-[var(--stratiq-green)]">3</span>} />
            <DetailTile label="Losing trades" value={<span className="text-[var(--stratiq-red)]">2</span>} />
            <DetailTile label="Avg win / avg loss" value="1.04x" />
          </div>
        </Panel>
      </div>
      <Panel title="Individual trades">
        <DataTable
          headers={[...tradeHeaders]}
          rows={sampleTrades.map((trade) => [trade[0], trade[1], trade[2], trade[3], trade[4], trade[5], money(trade[6]), trade[7]])}
        />
      </Panel>
      <Dialog open={compareOpen} title="Compare (sample)" onClose={() => setCompareOpen(false)}>
        <DataTable headers={["Strategy", "Return", "Drawdown"]} rows={[["RSI pullback", "2.4%", "4.1%"], ["London breakout", "1.1%", "3.0%"]]} />
      </Dialog>
      <Notice message={notice} />
    </>
  )
}
