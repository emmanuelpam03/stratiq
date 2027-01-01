import { useState } from "react"
import { Link } from "react-router-dom"
import { ConnectAccountDialog } from "@/features/workspace/ConnectAccountDialog"
import { EquityChart, Kpis, Notice, Panel, SelectField, buttonClass, money, primaryButtonClass, useNotice } from "@/features/workspace/ui"
import { useWorkspaceStore } from "@/features/workspace/workspace-store"

export function DashboardPage() {
  const accounts = useWorkspaceStore((state) => state.accounts)
  const { notice, say } = useNotice()
  const [connectOpen, setConnectOpen] = useState(false)

  return (
    <>
      <div>
        <h1 className="m-0 text-[25px] leading-tight font-bold tracking-[-.025em]">Dashboard</h1>
        <p className="mt-1 mb-0 text-[13px] text-[var(--stratiq-muted)]">Prototype with sample data. No live broker connection.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <SelectField label="Account" options={accounts.map((account) => `${account.name} (${account.env})`)} />
        <SelectField label="Period" options={["This month", "Last month"]} />
        <button className={primaryButtonClass} onClick={() => setConnectOpen(true)} type="button">Connect account</button>
      </div>
      <Kpis items={[
        ["Balance", "$10,000.00"],
        ["Equity", <span key="equity">$10,240.00 <small className="text-[13px] font-medium text-[var(--stratiq-green)]">▲ 2.4%</small></span>],
        ["Available margin", "$9,610.00"],
        ["Total P/L", <span key="total-pnl">{money(240)} <small className="text-[13px] font-medium text-[var(--stratiq-muted)]">last: +$130</small></span>],
      ]} />
      <EquityChart title="Sample equity" />
      <Kpis items={[["Active bots", "1"], ["Paused", "1"], ["Trades", "5"], ["Wins", "3"], ["Win rate", "60%"]]} />
      <Panel title="Open positions (sample)">
        <table className="w-full border-collapse text-[13px] whitespace-nowrap">
          <thead>
            <tr>
              {["Instrument", "Side", "Lots", "Entry", "Current", "Stop", "Target", "Floating P/L"].map((header) => (
                <th className="border-b border-[var(--stratiq-line)] px-2 py-2.5 text-left font-medium text-[var(--stratiq-muted)]" key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {["EURUSD", "Buy", "0.20", "1.0840", "1.0871", "1.0810", "1.0900"].map((cell) => <td className="border-b border-[var(--stratiq-line)] px-2 py-2.5" key={cell}>{cell}</td>)}
              <td className="border-b border-[var(--stratiq-line)] px-2 py-2.5">{money(62)}</td>
            </tr>
            <tr>
              {["XAUUSD", "Sell", "0.05", "2618.0", "2622.4", "2634.0", "2590.0"].map((cell) => <td className="border-b border-[var(--stratiq-line)] px-2 py-2.5" key={cell}>{cell}</td>)}
              <td className="border-b border-[var(--stratiq-line)] px-2 py-2.5">{money(-22)}</td>
            </tr>
          </tbody>
        </table>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Recent activity">
          <div className="grid gap-2 text-[13px]">
            <p className="m-0">Simulated buy on EURUSD</p>
            <p className="m-0">Index fade reported an error</p>
            <p className="m-0">Practice account synced</p>
            <p className="m-0">RSI pullback strategy updated</p>
          </div>
        </Panel>
        <Panel title="Health and risk">
          <div className="grid gap-2 text-[13px]">
            <p className="m-0">⚠ Main (LIVE) authorisation expired</p>
            <p className="m-0">⚠ Daily loss used: 36% of limit</p>
            <p className="m-0">✕ Index fade needs attention</p>
            <div className="flex flex-wrap gap-2">
              <Link className={buttonClass} to="/bot-studio">Build a bot</Link>
              <Link className={buttonClass} to="/strategy-lab">Run a backtest</Link>
            </div>
          </div>
        </Panel>
      </div>
      <ConnectAccountDialog open={connectOpen} onClose={() => setConnectOpen(false)} onConnected={say} />
      <Notice message={notice} />
    </>
  )
}
