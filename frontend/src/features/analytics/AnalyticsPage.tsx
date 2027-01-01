import { Bars, EquityChart, Kpis, Panel, SelectField, StatusLine, money } from "@/features/workspace/ui"
import { useWorkspaceStore } from "@/features/workspace/workspace-store"

export function AnalyticsPage() {
  const bots = useWorkspaceStore((state) => state.bots)

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <SelectField label="Period" options={["Last 30 days", "Last 90 days", "Year to date", "All time"]} />
        <SelectField label="Account" options={["All accounts", "Practice", "Main"]} />
        <SelectField label="Strategy" options={["All strategies", ...bots.map((bot) => bot.name)]} />
        <SelectField label="Instrument" options={["All instruments", "EURUSD", "GBPUSD", "XAUUSD", "US500"]} />
        <SelectField label="Direction" options={["Both", "Long", "Short"]} />
      </div>
      <p className="m-0 text-[11px] text-[var(--stratiq-muted)]">Analytics are based on illustrative sample data; filters are visual in this prototype.</p>
      <Kpis items={[
        ["Net P/L", money(240)],
        ["Return", "2.4%"],
        ["Profit factor", "1.62"],
        ["Win rate", "58%"],
        ["Max drawdown", "4.1%"],
        ["Average R", "1.4R"],
      ]} />
      <EquityChart title="Equity curve vs. balance" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Bars title="Performance by instrument" rows={[["EURUSD", 22], ["GBPUSD", 32], ["US500", 23], ["XAUUSD", -36]]} />
        <Bars title="Performance by session" rows={[["London", 180], ["New York", 75], ["Asia", -15]]} />
        <Bars title="Performance by strategy" rows={bots.map((bot) => [bot.name, bot.profitLoss])} />
        <Panel title="Risk and consistency">
          <StatusLine label="Average win" value={<span className="text-[var(--stratiq-green)]">+$37.67</span>} />
          <StatusLine label="Average loss" value={<span className="text-[var(--stratiq-red)]">−$36.25</span>} />
          <StatusLine label="Average holding time" value="3h 12m" />
          <StatusLine label="Long / short split" value="60% / 40%" />
        </Panel>
      </div>
    </>
  )
}
