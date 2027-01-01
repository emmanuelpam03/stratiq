import { useState } from "react"
import { Dialog, EnvTag } from "@/features/workspace/ui"
import { useWorkspaceStore } from "@/features/workspace/workspace-store"

const steps = ["broker", "permissions", "redirect", "found"] as const

export function ConnectAccountDialog({
  open,
  onClose,
  onConnected,
}: {
  open: boolean
  onClose: () => void
  onConnected: (message: string) => void
}) {
  const addAccount = useWorkspaceStore((state) => state.addAccount)
  const accountCount = useWorkspaceStore((state) => state.accounts.length)
  const [step, setStep] = useState<(typeof steps)[number]>("broker")
  const [selected, setSelected] = useState(true)

  const close = () => {
    setStep("broker")
    setSelected(true)
    onClose()
  }

  if (step === "broker") {
    return (
      <Dialog open={open} title="Connect account" confirmLabel="Continue" onClose={close} onConfirm={() => setStep("permissions")}>
        Choose your broker: <b>cTrader</b>
      </Dialog>
    )
  }
  if (step === "permissions") {
    return (
      <Dialog open={open} title="Permissions" confirmLabel="Go to cTrader" onClose={close} onConfirm={() => setStep("redirect")}>
        Read account details, balances and history. No order placement. Your password stays with cTrader.
      </Dialog>
    )
  }
  if (step === "redirect") {
    return (
      <Dialog open={open} title="Redirect (simulated)" confirmLabel="Simulate return" onClose={close} onConfirm={() => setStep("found")}>
        The real app opens cTrader’s official authorisation page here, then returns you.
      </Dialog>
    )
  }
  return (
    <Dialog
      open={open}
      title="✓ Connected"
      confirmLabel="Add selected"
      onClose={close}
      onConfirm={() => {
        if (selected) {
          addAccount({
            name: "New practice",
            id: `DEMO-${1001 + accountCount}`,
            env: "DEMO",
            balance: 5000,
            equity: 5000,
            status: "Connected",
            synced: "just now",
          })
        }
        onConnected("Accounts updated")
        close()
      }}
    >
      Accounts found:
      <label className="mt-2 flex items-center gap-2">
        <input checked={selected} type="checkbox" onChange={(event) => setSelected(event.target.checked)} />
        New practice <EnvTag env="DEMO" />
      </label>
    </Dialog>
  )
}
