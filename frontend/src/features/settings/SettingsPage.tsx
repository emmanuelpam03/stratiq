import { useEffect, useState, type FormEvent, type ReactNode } from "react"
import {
  ArrowUpRight,
  Camera,
  Check,
  ChevronRight,
  CircleHelp,
  CreditCard,
  KeyRound,
  Link2,
  LockKeyhole,
  Moon,
  Palette,
  Settings2,
  ShieldCheck,
  Sun,
  UserRound,
  Bell,
  type LucideIcon,
} from "lucide-react"
import { useThemeStore } from "@/stores/theme-store"

type SettingsSection = {
  id: string
  label: string
  icon: LucideIcon
}

const settingsGroups: { label: string; sections: SettingsSection[] }[] = [
  {
    label: "Personal",
    sections: [
      { id: "profile", label: "Profile", icon: UserRound },
      { id: "security", label: "Security", icon: ShieldCheck },
    ],
  },
  {
    label: "Preferences",
    sections: [
      { id: "appearance", label: "Appearance", icon: Palette },
      { id: "notifications", label: "Notifications", icon: Bell },
      { id: "trading-preferences", label: "Trading Preferences", icon: Settings2 },
    ],
  },
  {
    label: "Integrations",
    sections: [{ id: "connected-accounts", label: "Connected Accounts", icon: Link2 }],
  },
  {
    label: "Billing",
    sections: [{ id: "subscription", label: "Subscription", icon: CreditCard }],
  },
]

const initialProfile = {
  firstName: "Emmanuel",
  lastName: "Pam",
  email: "emmanuel@example.com",
  country: "Ghana",
  timezone: "Africa/Accra (GMT)",
  language: "English",
}

const initialTradingPreferences = {
  instrument: "XAUUSD (Gold)",
  timeframe: "H1",
  riskPerTrade: "1",
  dailyLoss: "3",
}

export function SettingsPage() {
  const { theme, toggleTheme } = useThemeStore()
  const [activeSection, setActiveSection] = useState("profile")
  const [profile, setProfile] = useState(initialProfile)
  const [tradingPreferences, setTradingPreferences] = useState(initialTradingPreferences)
  const [twoFactor, setTwoFactor] = useState(false)
  const [compact, setCompact] = useState(false)
  const [notificationPreferences, setNotificationPreferences] = useState({
    tradeActivity: true,
    botRiskAlerts: true,
    accountAlerts: true,
    marketInsights: false,
  })
  const [toast, setToast] = useState("")

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(""), 2600)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const showToast = (message: string) => setToast(message)
  const goToSection = (section: SettingsSection) => {
    setActiveSection(section.id)
    document.getElementById(`settings-${section.id}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    showToast("Profile changes are previewed locally; no account service is connected.")
  }

  const saveTradingPreferences = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    showToast("Trading preferences are previewed locally; no account service is connected.")
  }

  const setNotificationPreference = (key: keyof typeof notificationPreferences, checked: boolean) => {
    setNotificationPreferences((current) => ({ ...current, [key]: checked }))
    showToast("Notification preference updated in this preview.")
  }

  const cardPadding = compact ? "p-4" : "p-5"

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1370px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="mb-5">
          <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">Settings</h1>
          <p className="mt-1.5 mb-0 text-xs text-[var(--stratiq-muted)]">
            Manage your profile, connected accounts and STRATIQ preferences.
          </p>
        </div>

        <div className="grid min-w-0 gap-4 md:grid-cols-[205px_minmax(0,1fr)] lg:grid-cols-[215px_minmax(0,1fr)]">
          <nav
            aria-label="Settings sections"
            className="flex h-max max-w-full gap-1 overflow-x-auto rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-2 md:sticky md:top-[86px] md:flex-col md:overflow-visible"
          >
            {settingsGroups.map((group) => (
              <div className="shrink-0 md:shrink" key={group.label}>
                <p className="hidden px-3 pt-3 pb-1 text-[9px] font-bold uppercase tracking-[.13em] text-[var(--stratiq-subtle)] md:block">
                  {group.label}
                </p>
                <div className="flex gap-1 md:flex-col">
                  {group.sections.map(({ id, label, icon: Icon }) => (
                    <button
                      aria-current={activeSection === id ? "location" : undefined}
                      className={`inline-flex min-h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-left text-[10px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] md:w-full md:text-[11px] ${
                        activeSection === id
                          ? "bg-[var(--stratiq-raised)] font-semibold text-[var(--stratiq-text)] md:border-l-2 md:border-[var(--stratiq-accent)]"
                          : "text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)]"
                      }`}
                      key={id}
                      onClick={() => goToSection({ id, label, icon: Icon })}
                      type="button"
                    >
                      <Icon aria-hidden="true" size={14} />
                      <span className="whitespace-nowrap">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="grid min-w-0 gap-3.5">
            <SettingsCard
              className={cardPadding}
              description="Update the personal details associated with your STRATIQ account."
              id="settings-profile"
              title="Personal information"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3 border-b border-[var(--stratiq-line)] py-3.5">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--stratiq-raised)] text-lg font-bold text-[var(--stratiq-text)]">
                  EM
                </span>
                <div className="min-w-0 flex-1">
                  <strong className="block text-xs">Emmanuel Pam</strong>
                  <span className="mt-0.5 block text-[10px] text-[var(--stratiq-muted)]">Profile photo · JPG or PNG, max 5 MB</span>
                </div>
                <button
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--stratiq-line)] px-3 text-[10px] font-medium transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                  onClick={() => showToast("Photo upload requires the configured account service.")}
                  type="button"
                >
                  <Camera size={13} /> Change photo
                </button>
              </div>

              <form onSubmit={saveProfile}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="First name">
                    <input
                      autoComplete="given-name"
                      onChange={(event) => setProfile({ ...profile, firstName: event.target.value })}
                      required
                      value={profile.firstName}
                    />
                  </Field>
                  <Field label="Last name">
                    <input
                      autoComplete="family-name"
                      onChange={(event) => setProfile({ ...profile, lastName: event.target.value })}
                      required
                      value={profile.lastName}
                    />
                  </Field>
                  <Field label="Email address">
                    <input
                      autoComplete="email"
                      onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                      required
                      type="email"
                      value={profile.email}
                    />
                  </Field>
                  <Field label="Country">
                    <select onChange={(event) => setProfile({ ...profile, country: event.target.value })} value={profile.country}>
                      <option>Ghana</option>
                      <option>Nigeria</option>
                      <option>Mauritius</option>
                    </select>
                  </Field>
                  <Field label="Timezone">
                    <select onChange={(event) => setProfile({ ...profile, timezone: event.target.value })} value={profile.timezone}>
                      <option>Africa/Accra (GMT)</option>
                      <option>Africa/Lagos</option>
                      <option>Indian/Mauritius</option>
                    </select>
                  </Field>
                  <Field label="Language">
                    <select onChange={(event) => setProfile({ ...profile, language: event.target.value })} value={profile.language}>
                      <option>English</option>
                    </select>
                  </Field>
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <button
                    className="min-h-9 rounded-lg border border-[var(--stratiq-line)] px-3 text-[10px] font-medium transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                    onClick={() => {
                      setProfile(initialProfile)
                      showToast("Profile edits reset.")
                    }}
                    type="button"
                  >
                    Cancel
                  </button>
                  <button className="min-h-9 rounded-lg bg-[var(--stratiq-accent)] px-3.5 text-[10px] font-bold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]" type="submit">
                    Save changes
                  </button>
                </div>
              </form>
            </SettingsCard>

            <SettingsCard
              className={cardPadding}
              description="Manage how you sign in and protect your account."
              id="settings-security"
              title="Account security"
            >
              <SettingsRow
                action={
                  <ActionButton onClick={() => showToast("Password changes require the configured account service.")}>
                    <KeyRound size={13} /> Change password
                  </ActionButton>
                }
                description="Last updated: not available"
                title="Password"
              />
              <ToggleRow
                checked={twoFactor}
                description="Add an extra layer of security to your account."
                label="Two-factor authentication"
                onChange={(checked) => {
                  setTwoFactor(checked)
                  showToast("Two-factor authentication is only previewed here; account security is unchanged.")
                }}
              />
              <SettingsRow
                action={<ActionButton onClick={() => showToast("Session management requires the configured account service.")}>Manage sessions</ActionButton>}
                description="Review devices currently signed in to your account."
                title="Active sessions"
              />
            </SettingsCard>

            <SettingsCard
              className={cardPadding}
              description="Choose how STRATIQ looks on your devices."
              id="settings-appearance"
              title="Appearance"
            >
              <ToggleRow
                checked={theme === "dark"}
                description={`Use ${theme === "dark" ? "the dark charcoal" : "the light"} interface across STRATIQ.`}
                label="Dark mode"
                onChange={toggleTheme}
              />
              <ToggleRow
                checked={compact}
                description="Reduce spacing to show more information."
                label="Compact layout"
                onChange={(checked) => {
                  setCompact(checked)
                  showToast("Compact layout updated for this view.")
                }}
              />
            </SettingsCard>

            <SettingsCard
              className={cardPadding}
              description="Choose which events should generate in-app notifications."
              id="settings-notifications"
              title="Notification preferences"
            >
              <ToggleRow
                checked={notificationPreferences.tradeActivity}
                description="Trade opened, closed and order status updates."
                label="Trade activity"
                onChange={(checked) => setNotificationPreference("tradeActivity", checked)}
              />
              <ToggleRow
                checked={notificationPreferences.botRiskAlerts}
                description="Pauses, errors and configured risk thresholds."
                label="Bot status and risk alerts"
                onChange={(checked) => setNotificationPreference("botRiskAlerts", checked)}
              />
              <ToggleRow
                checked={notificationPreferences.accountAlerts}
                description="Connection, authorisation and sync updates."
                label="Account connection alerts"
                onChange={(checked) => setNotificationPreference("accountAlerts", checked)}
              />
              <ToggleRow
                checked={notificationPreferences.marketInsights}
                description="New analysis and strategy suggestions."
                label="AI market insights"
                onChange={(checked) => setNotificationPreference("marketInsights", checked)}
              />
            </SettingsCard>

            <SettingsCard
              className={cardPadding}
              description="Set default values used when configuring strategies and bots."
              id="settings-trading-preferences"
              title="Trading preferences"
            >
              <form onSubmit={saveTradingPreferences}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Default instrument">
                    <select
                      onChange={(event) => setTradingPreferences({ ...tradingPreferences, instrument: event.target.value })}
                      value={tradingPreferences.instrument}
                    >
                      <option>XAUUSD (Gold)</option>
                      <option>EURUSD</option>
                      <option>GBPUSD</option>
                    </select>
                  </Field>
                  <Field label="Default timeframe">
                    <select
                      onChange={(event) => setTradingPreferences({ ...tradingPreferences, timeframe: event.target.value })}
                      value={tradingPreferences.timeframe}
                    >
                      <option>H1</option>
                      <option>M15</option>
                      <option>H4</option>
                      <option>D1</option>
                    </select>
                  </Field>
                  <Field label="Default risk per trade (%)">
                    <input
                      max="5"
                      min="0.1"
                      onChange={(event) => setTradingPreferences({ ...tradingPreferences, riskPerTrade: event.target.value })}
                      required
                      step="0.1"
                      type="number"
                      value={tradingPreferences.riskPerTrade}
                    />
                  </Field>
                  <Field label="Default maximum daily loss (%)">
                    <input
                      max="10"
                      min="0.5"
                      onChange={(event) => setTradingPreferences({ ...tradingPreferences, dailyLoss: event.target.value })}
                      required
                      step="0.5"
                      type="number"
                      value={tradingPreferences.dailyLoss}
                    />
                  </Field>
                </div>
                <div className="mt-4 flex justify-end">
                  <button className="min-h-9 rounded-lg bg-[var(--stratiq-accent)] px-3.5 text-[10px] font-bold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]" type="submit">
                    Save preferences
                  </button>
                </div>
              </form>
            </SettingsCard>

            <SettingsCard
              className={cardPadding}
              description="Manage your broker connections and account permissions."
              id="settings-connected-accounts"
              title="Connected accounts"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-[var(--stratiq-line)] py-3 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[var(--stratiq-raised)] text-xs font-bold">cT</span>
                  <span className="min-w-0">
                    <strong className="block text-[11px]">cTrader · Practice account</strong>
                    <span className="mt-0.5 block text-[10px] text-[var(--stratiq-muted)]">Account ending ••4821 · Last synced recently</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[var(--stratiq-green)]">
                  <span className="size-1.5 rounded-full bg-[var(--stratiq-green)]" /> Connected
                </span>
              </div>
              <div className="mt-3 flex flex-wrap justify-end gap-2">
                <ActionButton onClick={() => showToast("Reconnecting requires the configured broker service.")}>Reconnect</ActionButton>
                <ActionButton onClick={() => showToast("Adding an account requires the configured broker service.")}>＋ Add account</ActionButton>
              </div>
            </SettingsCard>

            <SettingsCard
              className={cardPadding}
              description="Review your current STRATIQ plan and available features."
              id="settings-subscription"
              title="Subscription"
            >
              <SettingsRow
                action={
                  <button
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[var(--stratiq-accent)] px-3 text-[10px] font-bold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
                    onClick={() => showToast("Plan details require the configured billing service.")}
                    type="button"
                  >
                    View plans <ArrowUpRight size={13} />
                  </button>
                }
                description="Current subscription · Prototype display"
                title="Free plan"
              />
            </SettingsCard>

            <SettingsCard
              className={cardPadding}
              description="Actions here can permanently affect your STRATIQ account."
              id="settings-danger-zone"
              title="Danger zone"
              titleClassName="text-[var(--stratiq-red)]"
            >
              <SettingsRow
                action={
                  <button
                    className="min-h-9 rounded-lg border border-[var(--stratiq-red)]/40 px-3 text-[10px] font-semibold text-[var(--stratiq-red)] transition hover:bg-[var(--stratiq-red-soft)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-red)]"
                    onClick={() => {
                      if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
                        showToast("Account deletion must be completed through the secure account service.")
                      }
                    }}
                    type="button"
                  >
                    Delete account
                  </button>
                }
                description="Permanently delete your account and associated data."
                title="Delete account"
              />
            </SettingsCard>

            <p className="m-0 px-1 text-[9px] leading-5 text-[var(--stratiq-muted)]">
              Profile, security, notification, billing and broker settings shown here are prototype data. Changes are not sent to an account service.
            </p>
          </div>
        </div>
      </div>

      {toast && (
        <div
          className="fixed right-4 bottom-4 z-[60] max-w-[calc(100vw-2rem)] rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] px-4 py-3 text-xs text-[var(--stratiq-text)] shadow-xl sm:right-6"
          role="status"
        >
          {toast}
        </div>
      )}
    </main>
  )
}

function SettingsCard({
  id,
  title,
  description,
  className,
  titleClassName,
  children,
}: {
  id: string
  title: string
  description: string
  className: string
  titleClassName?: string
  children: ReactNode
}) {
  return (
    <section
      className={`scroll-mt-24 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] ${className}`}
      id={`settings-${id}`}
    >
      <h2 className={`m-0 text-[15px] font-bold ${titleClassName ?? ""}`}>{title}</h2>
      <p className="mt-1 mb-3 text-[10px] leading-5 text-[var(--stratiq-muted)]">{description}</p>
      {children}
    </section>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block min-w-0 text-[10px] font-medium text-[var(--stratiq-muted)]">
      <span className="mb-1.5 block">{label}</span>
      <span className="settings-field block [&_input]:min-h-10 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-[var(--stratiq-line)] [&_input]:bg-[var(--stratiq-page)] [&_input]:px-3 [&_input]:text-[11px] [&_input]:text-[var(--stratiq-text)] [&_input]:outline-none [&_input]:focus:border-[var(--stratiq-accent)] [&_select]:min-h-10 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-[var(--stratiq-line)] [&_select]:bg-[var(--stratiq-page)] [&_select]:px-3 [&_select]:text-[11px] [&_select]:text-[var(--stratiq-text)] [&_select]:outline-none [&_select]:focus:border-[var(--stratiq-accent)]">
        {children}
      </span>
    </label>
  )
}

function SettingsRow({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action: ReactNode
}) {
  return (
    <div className="flex flex-col justify-between gap-3 border-b border-[var(--stratiq-line)] py-3 last:border-0 sm:flex-row sm:items-center">
      <div className="min-w-0">
        <strong className="block text-[11px]">{title}</strong>
        <span className="mt-0.5 block text-[10px] leading-4 text-[var(--stratiq-muted)]">{description}</span>
      </div>
      {action}
    </div>
  )
}

function ActionButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--stratiq-line)] px-3 text-[10px] font-medium transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-[var(--stratiq-line)] py-3 last:border-0">
      <div className="min-w-0">
        <p className="m-0 text-[11px] font-semibold">{label}</p>
        <p className="mt-0.5 mb-0 text-[10px] leading-4 text-[var(--stratiq-muted)]">{description}</p>
      </div>
      <label className="relative mt-0.5 inline-flex h-[22px] w-[38px] shrink-0 cursor-pointer items-center">
        <input
          checked={checked}
          className="peer sr-only"
          onChange={(event) => onChange(event.target.checked)}
          type="checkbox"
        />
        <span className="absolute inset-0 rounded-full bg-[#414650] transition-colors peer-checked:bg-[var(--stratiq-accent)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--stratiq-accent)]" />
        <span className="pointer-events-none absolute left-[3px] size-4 rounded-full bg-white transition-transform peer-checked:translate-x-4" />
        <span className="sr-only">{label}</span>
      </label>
    </div>
  )
}
