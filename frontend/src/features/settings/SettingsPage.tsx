import { useEffect, useState, type FormEvent } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { useThemeStore } from "@/stores/theme-store"

type SettingsTab = "Profile" | "Security" | "Connected accounts" | "Preferences" | "Privacy"

const tabs: SettingsTab[] = ["Profile", "Security", "Connected accounts", "Preferences", "Privacy"]

export function SettingsPage() {
  const { theme, setTheme } = useThemeStore()
  const [params] = useSearchParams()
  const requested = params.get("tab")
  const [activeTab, setActiveTab] = useState<SettingsTab>(tabs.includes(requested as SettingsTab) ? requested as SettingsTab : "Profile")
  const [displayName, setDisplayName] = useState("Emmanuel")
  const [email, setEmail] = useState("you@example.com")
  const [toast, setToast] = useState("")

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(""), 2600)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setToast("Profile changes are previewed locally only.")
  }

  return (
    <>
        <nav className="flex max-w-full gap-1.5 overflow-x-auto" aria-label="Settings sections">
          {tabs.map((tab) => (
            <button
              aria-pressed={activeTab === tab}
              className={`min-h-9 shrink-0 rounded-lg border px-3 text-[11px] transition focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)] ${
                activeTab === tab
                  ? "border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)]"
                  : "border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] text-[var(--stratiq-muted)] hover:text-[var(--stratiq-text)]"
              }`}
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="grid gap-3.5">
          {activeTab === "Profile" && (
            <SettingsCard title="Profile">
              <form onSubmit={saveProfile}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Display name">
                    <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} required />
                  </Field>
                  <Field label="Email address">
                    <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                  </Field>
                </div>
                <p className="mt-3 mb-0 text-[10px] text-[var(--stratiq-muted)]">
                  Email changes would require verification in the production application.
                </p>
                <div className="mt-4 flex justify-end">
                  <button className="min-h-9 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3.5 text-[10px] font-bold text-[var(--stratiq-button-text)]" type="submit">
                    Save changes
                  </button>
                </div>
              </form>
            </SettingsCard>
          )}

          {activeTab === "Security" && (
            <SettingsCard title="Sign-in security">
              <StatusLine label="Two-factor authentication" value="Not configured" tone="amber" />
              <StatusLine label="Active sessions" value="This browser · current session" />
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Field label="Current password"><input type="password" placeholder="Current password" /></Field>
                <Field label="New password"><input type="password" placeholder="New password" /></Field>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="setting-button" disabled type="button">Enable 2FA (backend required)</button>
                <button className="setting-button" disabled type="button">Revoke other sessions (backend required)</button>
              </div>
            </SettingsCard>
          )}

          {activeTab === "Connected accounts" && (
            <SettingsCard title="Connected accounts">
              <p className="m-0 text-[11px] leading-5 text-[var(--stratiq-muted)]">
                Broker permissions are managed through the broker authorisation flow.
              </p>
              <StatusLine label="cTrader" value="Read-only account access" />
              <Link className="setting-button mt-4 inline-flex" to="/accounts">
                Manage connections
              </Link>
            </SettingsCard>
          )}

          {activeTab === "Preferences" && (
            <SettingsCard title="Preferences">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Field label="Theme">
                  <select value={theme} onChange={(event) => setTheme(event.target.value as "dark" | "light")}>
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                  </select>
                </Field>
                <Field label="Default account">
                  <select defaultValue="Practice"><option>Practice</option><option>Main</option></select>
                </Field>
                <Field label="Currency">
                  <select defaultValue="USD"><option>USD</option><option>MUR</option><option>EUR</option></select>
                </Field>
                <Field label="Timezone">
                  <select defaultValue="UTC"><option>UTC</option><option>Africa/Accra</option><option>Indian/Mauritius</option></select>
                </Field>
              </div>
              <div className="mt-4 grid gap-2 text-[11px]">
                <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Email me important security alerts</label>
                <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Notify me about connection issues</label>
              </div>
            </SettingsCard>
          )}

          {activeTab === "Privacy" && (
            <SettingsCard title="Privacy">
              <p className="m-0 mb-3 text-[11px] text-[var(--stratiq-muted)]">
                Review and control how your workspace data is handled.
              </p>
              <StatusLine label="Download personal data" value="Export (backend required)" disabled />
              <StatusLine label="Delete account" value="Request deletion (backend required)" disabled />
              <p className="mt-3 mb-0 text-[10px] text-[var(--stratiq-muted)]">
                Data export and deletion controls are visual placeholders in this prototype.
              </p>
            </SettingsCard>
          )}

          <SettingsCard title="Important">
            <p className="m-0 text-[10px] leading-5 text-[var(--stratiq-muted)]">
              Security, account deletion and data export actions require a secure backend and are not simulated as successful here.
            </p>
          </SettingsCard>
        </div>

      {toast && <div className="fixed right-4 bottom-4 z-[80] max-w-[calc(100vw-2rem)] rounded-md bg-[var(--stratiq-accent)] px-3.5 py-2 text-[13px] text-[var(--stratiq-button-text)]" role="status">{toast}</div>}
    </>
  )
}

function SettingsCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:p-[17px]">
      <h2 className="m-0 mb-3 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-[10px] font-medium text-[var(--stratiq-muted)]">
      <span className="mb-1.5 block">{label}</span>
      <span className="block [&_input]:min-h-10 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-[var(--stratiq-line)] [&_input]:bg-[var(--stratiq-page)] [&_input]:px-3 [&_input]:text-[11px] [&_input]:text-[var(--stratiq-text)] [&_input]:outline-none [&_select]:min-h-10 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-[var(--stratiq-line)] [&_select]:bg-[var(--stratiq-page)] [&_select]:px-3 [&_select]:text-[11px] [&_select]:text-[var(--stratiq-text)] [&_select]:outline-none">
        {children}
      </span>
    </label>
  )
}

function StatusLine({
  label,
  value,
  tone,
  disabled,
}: {
  label: string
  value: string
  tone?: "amber"
  disabled?: boolean
}) {
  return (
    <div className="flex flex-col justify-between gap-2 border-b border-[var(--stratiq-line)] py-3 text-[11px] last:border-0 sm:flex-row sm:items-center">
      <span>{label}</span>
      {disabled ? (
        <button className="setting-button" disabled type="button">{value}</button>
      ) : (
        <b className={tone === "amber" ? "text-[var(--stratiq-amber)]" : "text-[var(--stratiq-text)]"}>{value}</b>
      )}
    </div>
  )
}
