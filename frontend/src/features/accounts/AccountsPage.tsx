import { useState } from "react"
import { Link } from "react-router-dom"
import { ConnectAccountDialog } from "@/features/workspace/ConnectAccountDialog"
import { DetailTile, Dialog, EnvTag, Notice, Panel, StatusLine, buttonClass, formatMoney, primaryButtonClass, useNotice } from "@/features/workspace/ui"
import { useWorkspaceStore } from "@/features/workspace/workspace-store"

export function AccountsPage() {
  const accounts = useWorkspaceStore((state) => state.accounts)
  const renameAccount = useWorkspaceStore((state) => state.renameAccount)
  const removeAccount = useWorkspaceStore((state) => state.removeAccount)
  const { notice, say } = useNotice()
  const [connectOpen, setConnectOpen] = useState(false)
  const [renameIndex, setRenameIndex] = useState<number | null>(null)
  const [renameValue, setRenameValue] = useState("")
  const [disconnectIndex, setDisconnectIndex] = useState<number | null>(null)

  return (
    <>
      <div>
        <button className={primaryButtonClass} onClick={() => setConnectOpen(true)} type="button">Connect cTrader account</button>
        <p className="mt-2 mb-0 text-[13px] text-[var(--stratiq-muted)]">
          Manage authorisations and choose which accounts appear in your workspace. No broker password is collected here.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {accounts.map((account, index) => (
          <Panel key={account.id} title={<span className="flex items-center justify-between gap-2"><b>{account.name}</b><EnvTag env={account.env} /></span>}>
            <div className="mb-2 grid gap-3 sm:grid-cols-3">
              <DetailTile label="Balance" value={formatMoney(account.balance)} />
              <DetailTile label="Equity" value={formatMoney(account.equity)} />
              <DetailTile label="Connection" value={<span className={account.status === "Expired" ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-green)]"}>{account.status}</span>} />
            </div>
            <StatusLine label="Account ID" value={account.id} />
            <StatusLine label="Broker" value="cTrader connection" />
            <StatusLine label="Permissions" value="Read account information" />
            <p className="my-2 text-[13px] text-[var(--stratiq-muted)]">Synced {account.synced}</p>
            <div className="flex flex-wrap gap-2">
              <Link className={buttonClass} to={`/accounts/${index}`}>Account overview</Link>
              <button className={buttonClass} onClick={() => { setRenameIndex(index); setRenameValue(account.name) }} type="button">Rename</button>
              {account.status === "Expired"
                ? <button className={buttonClass} onClick={() => setConnectOpen(true)} type="button">Reauthorise</button>
                : <button className={buttonClass} onClick={() => say("Sample account refreshed")} type="button">Refresh</button>}
              <button className={buttonClass} onClick={() => setDisconnectIndex(index)} type="button">Disconnect</button>
            </div>
          </Panel>
        ))}
      </div>
      <ConnectAccountDialog open={connectOpen} onClose={() => setConnectOpen(false)} onConnected={say} />
      <Dialog
        open={renameIndex !== null}
        title="Rename account"
        confirmLabel="Rename"
        onClose={() => setRenameIndex(null)}
        onConfirm={() => {
          if (renameIndex !== null) renameAccount(renameIndex, renameValue.replace(/[<>"]/g, "") || accounts[renameIndex].name)
          setRenameIndex(null)
        }}
      >
        <input className="min-h-9 w-full rounded-md border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] px-2.5" aria-label="Name" value={renameValue} onChange={(event) => setRenameValue(event.target.value)} />
      </Dialog>
      <Dialog
        open={disconnectIndex !== null}
        title="Disconnect account?"
        confirmLabel="Disconnect"
        onClose={() => setDisconnectIndex(null)}
        onConfirm={() => {
          if (disconnectIndex !== null) removeAccount(disconnectIndex)
          setDisconnectIndex(null)
        }}
      >
        This removes it from the prototype.
      </Dialog>
      <Notice message={notice} />
    </>
  )
}
