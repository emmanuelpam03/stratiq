import { useEffect, useState, type ReactNode } from "react"
import {
  Check,
  CircleHelp,
  Copy,
  Info,
  LockKeyhole,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Star,
  Unplug,
} from "lucide-react"
import { accountSampleData } from "@/features/accounts/accounts-sample-data"

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value)

const buttonClass =
  "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-2.5 text-[11px] font-medium text-[var(--stratiq-text)] transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"

export function AccountsPage() {
  const [preferredAccount, setPreferredAccount] = useState("practice")
  const [notice, setNotice] = useState("")

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const announce = (message: string) => setNotice(message)
  const copyAccountId = async (accountId: string) => {
    try {
      await navigator.clipboard.writeText(accountId)
      announce("Sample account ID copied.")
    } catch {
      announce("Couldn’t copy the sample account ID.")
    }
  }

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1500px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">Accounts</h1>
            <p className="mt-1.5 mb-0 text-xs text-[var(--stratiq-muted)]">
              Connect and manage your trading accounts.
            </p>
          </div>
          <button
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3.5 text-xs font-semibold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--stratiq-accent)]"
            onClick={() => announce("Broker account connection isn’t available in this preview yet.")}
            type="button"
          >
            <Plus size={16} /> Connect account
          </button>
        </div>

        <div className="mb-4 flex items-start gap-2.5 rounded-lg border border-[var(--stratiq-accent-border)] bg-[var(--stratiq-accent-soft)] px-3.5 py-3 text-[11px] leading-5 text-[var(--stratiq-muted)]">
          <Info className="mt-0.5 shrink-0 text-[var(--stratiq-accent)]" size={15} />
          <p className="m-0">
            {accountSampleData.sourceLabel}. Balances and connection statuses below are examples, not live account information.
          </p>
        </div>

        <section className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2" aria-label="Trading accounts">
          {accountSampleData.accounts.map((account) => {
            const isPreferred = preferredAccount === account.id
            const isConnected = account.status === "Connected"
            const isPositive = account.equityChange >= 0

            return (
              <article
                className="min-w-0 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-5"
                key={account.id}
              >
                <div className="flex items-center justify-between gap-3 border-b border-[var(--stratiq-line)] pb-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--stratiq-raised)] text-[var(--stratiq-accent)]">
                      <Unplug size={19} strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="m-0 text-base font-bold">{account.name}</h2>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wide ${
                            account.environment === "Demo"
                              ? "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]"
                              : "bg-[var(--stratiq-raised)] text-[var(--stratiq-amber)]"
                          }`}
                        >
                          {account.environment.toUpperCase()}
                        </span>
                        {isPreferred && (
                          <span className="rounded-full bg-[var(--stratiq-accent-soft)] px-2 py-0.5 text-[9px] font-semibold text-[var(--stratiq-accent)]">
                            PREFERRED
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 mb-0 text-[11px] text-[var(--stratiq-muted)]">{account.broker}</p>
                    </div>
                  </div>
                  <button
                    aria-label={`${account.name} account options`}
                    className="grid size-8 shrink-0 place-items-center rounded-lg text-[var(--stratiq-muted)] transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                    onClick={() => announce("Account options are for display only in this preview.")}
                    type="button"
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                <div className="divide-y divide-[var(--stratiq-line)]">
                  <div className="grid grid-cols-2 py-3.5">
                    <AccountField label="Account ID">
                      <span className="flex flex-wrap items-center gap-1.5">
                        {account.accountId}
                        <button
                          aria-label={`Copy ${account.accountId}`}
                          className="rounded p-0.5 text-[var(--stratiq-muted)] hover:text-[var(--stratiq-accent)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                          onClick={() => void copyAccountId(account.accountId)}
                          type="button"
                        >
                          <Copy size={12} />
                        </button>
                      </span>
                    </AccountField>
                    <AccountField label="Currency">{account.currency}</AccountField>
                  </div>
                  <div className="grid grid-cols-2 py-3.5">
                    <AccountField label="Balance">{formatCurrency(account.balance)}</AccountField>
                    <AccountField label="Equity">
                      <span className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        {formatCurrency(account.equity)}
                        <span className={`text-[10px] font-medium ${isPositive ? "text-[var(--stratiq-green)]" : "text-[var(--stratiq-red)]"}`}>
                          {isPositive ? "+" : "−"}{Math.abs(account.equityChange).toFixed(2)}%
                        </span>
                      </span>
                    </AccountField>
                  </div>
                  <div className="grid grid-cols-2 py-3.5">
                    <AccountField label="Status">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${
                          isConnected
                            ? "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]"
                            : "bg-[var(--stratiq-raised)] text-[var(--stratiq-amber)]"
                        }`}
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {account.status}
                      </span>
                    </AccountField>
                    <AccountField label="Last synced">
                      <span className="flex flex-wrap items-center gap-1.5">
                        {account.synced}
                        <RefreshCw className="text-[var(--stratiq-muted)]" size={11} />
                      </span>
                    </AccountField>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-[var(--stratiq-line)] pt-3 sm:grid-cols-3">
                  <button
                    className={buttonClass}
                    onClick={() =>
                      announce(`${account.name}: sample ${account.accountId} account in ${account.currency}.`)
                    }
                    type="button"
                  >
                    Details
                  </button>
                  <button
                    className={buttonClass}
                    onClick={() => announce("Account renaming isn’t available in this preview.")}
                    type="button"
                  >
                    Rename
                  </button>
                  <button
                    aria-pressed={isPreferred}
                    className={`${buttonClass} ${isPreferred ? "border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)] hover:brightness-110" : ""}`}
                    onClick={() => {
                      setPreferredAccount(account.id)
                      announce(`${account.name} set as preferred for this preview.`)
                    }}
                    type="button"
                  >
                    {isPreferred ? <Check size={13} /> : <Star size={13} />}
                    {isPreferred ? "Preferred" : "Set preferred"}
                  </button>
                  {isConnected ? (
                    <button
                      className={buttonClass}
                      onClick={() => announce("Live account refresh isn’t available; these figures are illustrative.")}
                      type="button"
                    >
                      <RefreshCw size={13} /> Refresh
                    </button>
                  ) : (
                    <button
                      className={`${buttonClass} text-[var(--stratiq-accent)]`}
                      onClick={() => announce("Broker reauthorisation isn’t available in this preview yet.")}
                      type="button"
                    >
                      Reauthorise
                    </button>
                  )}
                  <button
                    className={`${buttonClass} text-[var(--stratiq-red)]`}
                    onClick={() => announce("Disconnect isn’t available because no broker account is linked in this preview.")}
                    type="button"
                  >
                    Disconnect
                  </button>
                </div>
              </article>
            )
          })}
        </section>

        <section className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-5">
          <Info className="mt-0.5 shrink-0 text-[var(--stratiq-accent)]" size={19} />
          <div>
            <h2 className="m-0 text-sm font-semibold">How account connection works</h2>
            <p className="mt-1.5 mb-0 text-xs leading-6 text-[var(--stratiq-muted)]">
              Broker linking is not configured in this app yet. These cards are examples only; no broker authorisation or account data is being exchanged.
            </p>
          </div>
        </section>

        <div className="mt-7 flex flex-wrap items-start gap-x-3 gap-y-2 border-t border-[var(--stratiq-line)] px-2 py-5 text-xs leading-6 text-[var(--stratiq-muted)]">
          <LockKeyhole className="mt-1 shrink-0" size={17} />
          <strong className="font-semibold text-[var(--stratiq-text)]">Account security</strong>
          <span aria-hidden="true" className="hidden text-[var(--stratiq-line)] sm:inline">│</span>
          <p className="m-0 flex-1 basis-full sm:basis-auto">
            No broker credentials are requested or stored by this preview. Secure account authorisation will be required before live accounts can be connected.
          </p>
          <CircleHelp className="mt-1 shrink-0 text-[var(--stratiq-subtle)]" size={15} aria-hidden="true" />
        </div>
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

function AccountField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 px-2 first:pl-0 last:pr-0 [&+div]:border-l [&+div]:border-[var(--stratiq-line)] [&+div]:pl-4">
      <p className="mb-1 text-[10px] text-[var(--stratiq-muted)]">{label}</p>
      <div className="break-words text-xs font-semibold sm:text-[13px]">{children}</div>
    </div>
  )
}
