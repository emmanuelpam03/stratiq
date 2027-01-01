import { Link, useParams } from "react-router-dom"
import { EnvTag, EquityChart, Kpis, Panel, StatusLine, buttonClass, formatMoney } from "@/features/workspace/ui"
import { useWorkspaceStore } from "@/features/workspace/workspace-store"

export function AccountDetailPage() {
  const accounts = useWorkspaceStore((state) => state.accounts)
  const index = Number(useParams().accountId)
  const account = accounts[Number.isFinite(index) ? index : 0] ?? accounts[0]
  if (!account) return <p className="text-[13px] text-[var(--stratiq-muted)]">No accounts connected.</p>

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <EnvTag env={account.env} />
        <span className="text-[13px] text-[var(--stratiq-muted)]">Connected account overview · illustrative values</span>
        <Link className={buttonClass} to="/accounts">Manage accounts</Link>
      </div>
      <Kpis items={[
        ["Balance", formatMoney(account.balance)],
        ["Equity", formatMoney(account.equity)],
        ["Free margin", "$9,610.00"],
        ["Connection status", account.status],
      ]} />
      <EquityChart title="Account equity history" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Connection and permissions">
          <StatusLine label="Provider" value="cTrader" />
          <StatusLine label="Environment" value={account.env} />
          <StatusLine label="Permissions" value="Read-only account access" />
          <StatusLine label="Last sync" value={`${account.synced} (sample)`} />
        </Panel>
        <Panel title="Account activity">
          <StatusLine label="Account synchronised" value={account.synced} />
          <StatusLine label="Balance snapshot updated" value="Today" />
          <StatusLine label="No order execution permissions" value="Read-only" />
        </Panel>
      </div>
    </>
  )
}
