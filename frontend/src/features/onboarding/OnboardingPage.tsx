import { useEffect, useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Link2,
  TrendingUp,
} from "lucide-react"

type MarketPreference = "Forex & CFDs" | "Still exploring"
type ExperiencePreference = "Beginner" | "Some experience"
type ConnectionChoice = "Connect later" | "Connect cTrader"

type OnboardingDraft = {
  displayName: string
  workspaceName: string
  market: MarketPreference
  experience: ExperiencePreference
  connectionChoice: ConnectionChoice
}

const draftKey = "stratiq:onboarding-draft"
const completedKey = "stratiq:onboarding-completed"

const defaultDraft: OnboardingDraft = {
  displayName: "",
  workspaceName: "",
  market: "Forex & CFDs",
  experience: "Beginner",
  connectionChoice: "Connect later",
}

const steps = [
  { title: "Your profile", eyebrow: "PROFILE" },
  { title: "Trading preferences", eyebrow: "PREFERENCES" },
  { title: "Connect account", eyebrow: "CONNECTION" },
  { title: "Review setup", eyebrow: "REVIEW" },
] as const

function loadDraft(): OnboardingDraft {
  try {
    const saved = localStorage.getItem(draftKey)
    return saved ? { ...defaultDraft, ...JSON.parse(saved) } : defaultDraft
  } catch {
    return defaultDraft
  }
}

export function OnboardingPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<OnboardingDraft>(loadDraft)
  const [acknowledgedConnection, setAcknowledgedConnection] = useState(false)
  const [reviewConfirmed, setReviewConfirmed] = useState(false)
  const [notice, setNotice] = useState("")
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    localStorage.setItem(draftKey, JSON.stringify(draft))
  }, [draft])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 3000)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const updateDraft = <Key extends keyof OnboardingDraft>(
    key: Key,
    value: OnboardingDraft[Key],
  ) => setDraft((current) => ({ ...current, [key]: value }))

  const validateProfile = () => {
    if (!draft.displayName.trim()) {
      setNotice("Enter a display name.")
      return false
    }
    if (draft.displayName.trim().length < 2) {
      setNotice("Display name must be at least 2 characters.")
      return false
    }
    if (!draft.workspaceName.trim()) {
      setNotice("Enter a workspace name.")
      return false
    }
    if (draft.workspaceName.trim().length < 2) {
      setNotice("Workspace name must be at least 2 characters.")
      return false
    }
    return true
  }

  const continueToNextStep = (event: FormEvent) => {
    event.preventDefault()
    setNotice("")

    if (step === 0 && !validateProfile()) return
    if (step === 2 && draft.connectionChoice === "Connect cTrader" && !acknowledgedConnection) {
      setNotice("Please acknowledge the cTrader connection notice.")
      return
    }
    if (step === 3) {
      if (!reviewConfirmed) {
        setNotice("Please confirm that you reviewed your setup choices.")
        return
      }
      localStorage.setItem(completedKey, "true")
      setCompleted(true)
      return
    }
    setStep((current) => Math.min(current + 1, 3))
  }

  const goBack = () => {
    setNotice("")
    setStep((current) => Math.max(current - 1, 0))
  }

  const skipForNow = () => {
    localStorage.setItem(completedKey, "skipped")
    navigate("/dashboard")
  }

  const finish = () => navigate("/dashboard")

  return (
    <main className="onboarding-page min-h-screen bg-[var(--stratiq-page)] text-[var(--stratiq-text)]">
      <div className="grid min-h-screen lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="border-b border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-5 py-5 lg:flex lg:min-h-screen lg:flex-col lg:border-r lg:border-b-0 lg:px-7 lg:py-8">
          <div className="flex items-center gap-2.5 text-[15px] font-bold tracking-[.14em]">
            <span className="grid size-8 place-items-center rounded-lg bg-[var(--stratiq-accent)] text-[var(--stratiq-button-text)]">
              <TrendingUp size={17} strokeWidth={2.4} />
            </span>
            STRATIQ
          </div>

          <div className="mt-5 lg:mt-14">
            <h1 className="m-0 max-w-[230px] text-xl leading-[1.25] font-bold tracking-[-.035em] lg:text-[25px]">
              Let&apos;s get your workspace ready.
            </h1>
            <p className="mt-2 mb-0 hidden text-[13px] leading-6 text-[var(--stratiq-muted)] lg:block">
              A few quick steps to set up your STRATIQ experience. You can update most preferences later.
            </p>
          </div>

          <nav className="mt-5 grid grid-cols-4 gap-2 lg:mt-9 lg:grid-cols-1 lg:gap-5" aria-label="Onboarding steps">
            {steps.map((item, index) => {
              const active = index === step
              const done = index < step
              return (
                <div
                  className={`flex items-center gap-2.5 text-[11px] lg:text-[13px] ${
                    active
                      ? "text-[var(--stratiq-text)]"
                      : done
                        ? "text-[var(--stratiq-green)]"
                        : "text-[var(--stratiq-subtle)]"
                  }`}
                  key={item.title}
                  aria-current={active ? "step" : undefined}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full border text-[11px] font-bold lg:size-8 ${
                      active
                        ? "border-[var(--stratiq-accent-border)] bg-[var(--stratiq-accent-soft)] text-[var(--stratiq-accent)]"
                        : done
                          ? "border-[var(--stratiq-green-line)] bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]"
                          : "border-[var(--stratiq-line)]"
                    }`}
                  >
                    {done ? <Check size={14} /> : index + 1}
                  </span>
                  <span className="hidden lg:block">{item.title}</span>
                </div>
              )
            })}
          </nav>

          <p className="mt-auto hidden text-[11px] leading-5 text-[var(--stratiq-subtle)] lg:block">
            STRATIQ is software, not a broker or custodian.
            <br />
            Your funds remain with your broker.
          </p>
        </aside>

        <section className="relative flex min-h-0 flex-col px-5 py-5 sm:px-8 lg:px-[7vw] lg:py-8">
          {!completed && (
            <div className="mx-auto flex w-full max-w-[660px] items-center justify-between text-[12px] text-[var(--stratiq-muted)]">
              <span className="font-semibold tracking-[.12em]">WORKSPACE SETUP</span>
              <button
                className="min-h-10 rounded-lg px-2 text-[12px] text-[var(--stratiq-muted)] transition hover:text-[var(--stratiq-text)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                onClick={skipForNow}
                type="button"
              >
                Skip for now
              </button>
            </div>
          )}

          <div className="mx-auto mt-5 h-1 w-full max-w-[660px] overflow-hidden rounded-full bg-[var(--stratiq-raised)] lg:mt-7">
            <div
              className="h-full rounded-full bg-[var(--stratiq-accent)] transition-[width] duration-300"
              style={{ width: completed ? "100%" : `${(step + 1) * 25}%` }}
            />
          </div>

          <div className="mx-auto w-full max-w-[660px] flex-1 py-8 lg:py-10">
            {completed ? (
              <section className="grid min-h-[calc(100vh-180px)] place-content-center text-center" aria-live="polite">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]">
                  <Check size={30} strokeWidth={2} />
                </span>
                <p className="mb-3 mt-5 text-[11px] font-bold tracking-[.14em] text-[var(--stratiq-accent)]">
                  SETUP CHECKPOINT COMPLETE
                </p>
                <h2 className="m-0 text-[27px] leading-tight font-bold tracking-[-.035em] sm:text-[32px]">
                  Your workspace is ready to explore.
                </h2>
                <p className="mx-auto mt-3 max-w-[510px] text-[14px] leading-6 text-[var(--stratiq-muted)]">
                  Your setup choices are saved in this preview. This flow is ready to connect to your account backend.
                </p>
                <button
                  className="mx-auto mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--stratiq-accent)] px-5 text-[14px] font-bold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--stratiq-accent)]"
                  onClick={finish}
                  type="button"
                >
                  Go to dashboard <ArrowRight size={16} />
                </button>
              </section>
            ) : (
              <form onSubmit={continueToNextStep}>
                <p className="mb-3 text-[11px] font-bold tracking-[.14em] text-[var(--stratiq-accent)]">
                  STEP 0{step + 1} / 04
                </p>
                <h2 className="m-0 text-[26px] leading-tight font-bold tracking-[-.035em] sm:text-[29px]">
                  {step === 0 && "Tell us about yourself"}
                  {step === 1 && "Set your trading preferences"}
                  {step === 2 && "Connect your trading account"}
                  {step === 3 && "Review your setup"}
                </h2>
                <p className="mt-2 mb-7 text-[14px] leading-6 text-[var(--stratiq-muted)]">
                  {step === 0 && "Set up the basics so your workspace feels familiar from day one."}
                  {step === 1 && "Choose the markets and experience level that fit how you trade."}
                  {step === 2 && "STRATIQ starts with cTrader connectivity. You can connect now or do this later."}
                  {step === 3 && "Check your choices before completing setup."}
                </p>

                {step === 0 && (
                  <div className="grid gap-4">
                    <Field
                      id="display-name"
                      label="Display name"
                      value={draft.displayName}
                      onChange={(value) => updateDraft("displayName", value)}
                      placeholder="Your name"
                      autoComplete="name"
                      required
                    />
                    <Field
                      id="workspace-name"
                      label="Workspace name"
                      value={draft.workspaceName}
                      onChange={(value) => updateDraft("workspaceName", value)}
                      placeholder="Personal workspace"
                      hint="This name is only used to identify your STRATIQ workspace."
                      required
                    />
                  </div>
                )}

                {step === 1 && (
                  <div className="grid gap-6">
                    <ChoiceGroup
                      label="Which markets interest you?"
                      options={[
                        ["Forex & CFDs", "Currency pairs, indices, commodities and eligible CFDs."],
                        ["Still exploring", "I’m learning and deciding what to focus on."],
                      ]}
                      value={draft.market}
                      onChange={(value) => updateDraft("market", value as MarketPreference)}
                    />
                    <ChoiceGroup
                      label="Your trading experience"
                      options={[
                        ["Beginner", "I’m new and learning the fundamentals."],
                        ["Some experience", "I understand the basics and have traded before."],
                      ]}
                      value={draft.experience}
                      onChange={(value) => updateDraft("experience", value as ExperiencePreference)}
                    />
                  </div>
                )}

                {step === 2 && (
                  <div className="grid gap-4">
                    <div className="flex items-center gap-3 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-[var(--stratiq-raised)] text-[var(--stratiq-accent)]">
                        <Link2 size={21} />
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[14px]">cTrader</strong>
                        <p className="mt-1 mb-0 text-[12px] text-[var(--stratiq-muted)]">Connect through cTrader Open API</p>
                      </div>
                      <span className="ml-auto hidden rounded-full border border-[var(--stratiq-line)] px-2 py-1 text-[10px] text-[var(--stratiq-muted)] sm:block">
                        Initial integration
                      </span>
                    </div>

                    <div className="rounded-lg border border-[var(--stratiq-amber)]/30 bg-[var(--stratiq-amber-soft)] px-4 py-3 text-[12px] leading-5 text-[var(--stratiq-muted)]">
                      The initial milestone supports account connectivity, not live order execution. cTrader authorisation is not simulated in this preview.
                    </div>

                    <ChoiceGroup
                      label="Account connection"
                      options={[
                        ["Connect later", "Connect an account from the Accounts page."],
                        ["Connect cTrader", "Continue to the cTrader connection flow when configured."],
                      ]}
                      value={draft.connectionChoice}
                      onChange={(value) => {
                        updateDraft("connectionChoice", value as ConnectionChoice)
                        setAcknowledgedConnection(false)
                      }}
                    />

                    {draft.connectionChoice === "Connect cTrader" && (
                      <div className="grid gap-3">
                        <button
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-4 text-[14px] font-bold text-[var(--stratiq-button-text)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--stratiq-accent)]"
                          onClick={() => setNotice("cTrader authorisation is unavailable until the secure integration is configured.")}
                          type="button"
                        >
                          <Link2 size={16} /> Connect cTrader
                        </button>
                        <label className="flex items-start gap-2.5 text-[12px] leading-5 text-[var(--stratiq-muted)]">
                          <input
                            className="mt-0.5 size-4 shrink-0 accent-[var(--stratiq-accent)]"
                            checked={acknowledgedConnection}
                            onChange={(event) => setAcknowledgedConnection(event.target.checked)}
                            type="checkbox"
                          />
                          I understand STRATIQ is not a broker and does not hold my funds.
                        </label>
                      </div>
                    )}
                  </div>
                )}

                {step === 3 && (
                  <div className="grid gap-4">
                    <div className="overflow-hidden rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)]">
                      <SummaryRow label="Display name" value={draft.displayName} onEdit={() => setStep(0)} />
                      <SummaryRow label="Workspace name" value={draft.workspaceName} onEdit={() => setStep(0)} />
                      <SummaryRow label="Market preference" value={draft.market} onEdit={() => setStep(1)} />
                      <SummaryRow label="Trading experience" value={draft.experience} onEdit={() => setStep(1)} />
                      <SummaryRow label="Account connection" value={draft.connectionChoice} onEdit={() => setStep(2)} />
                    </div>
                    <div className="rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] px-4 py-3 text-[12px] leading-5 text-[var(--stratiq-muted)]">
                      You can change preferences later in Settings. Live order execution is not available in this milestone.
                    </div>
                    <label className="flex items-start gap-2.5 text-[12px] leading-5 text-[var(--stratiq-muted)]">
                      <input
                        className="mt-0.5 size-4 shrink-0 accent-[var(--stratiq-accent)]"
                        checked={reviewConfirmed}
                        onChange={(event) => setReviewConfirmed(event.target.checked)}
                        type="checkbox"
                      />
                      I have reviewed these setup choices.
                    </label>
                  </div>
                )}

                {notice && (
                  <p className="mt-4 mb-0 rounded-lg border border-[var(--stratiq-accent-border)] bg-[var(--stratiq-accent-soft)] px-3 py-2.5 text-[12px] text-[var(--stratiq-text)]" role="status" aria-live="polite">
                    {notice}
                  </p>
                )}

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-[var(--stratiq-line)] pt-5">
                  <button
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--stratiq-line)] px-4 text-[14px] font-semibold transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)] disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={step === 0}
                    onClick={goBack}
                    type="button"
                  >
                    <ArrowLeft size={15} /> Back
                  </button>
                  <button
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--stratiq-accent)] px-5 text-[14px] font-bold text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--stratiq-accent)]"
                    type="submit"
                  >
                    {step === 3 ? "Complete setup" : "Continue"} <Check size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  required,
  autoComplete,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  hint?: string
  required?: boolean
  autoComplete?: string
}) {
  return (
    <label className="block text-[13px] font-semibold" htmlFor={id}>
      {label}
      <input
        className="mt-2 min-h-12 w-full rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3.5 text-[14px] font-normal text-[var(--stratiq-text)] outline-none transition placeholder:text-[var(--stratiq-subtle)] focus:border-[var(--stratiq-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)]"
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
      />
      {hint && <span className="mt-2 block text-[11px] font-normal leading-5 text-[var(--stratiq-muted)]">{hint}</span>}
    </label>
  )
}

function ChoiceGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: [string, string][]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <fieldset className="grid gap-2 border-0 p-0">
      <legend className="mb-2 text-[13px] font-semibold">{label}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map(([title, description]) => {
          const selected = value === title
          return (
            <button
              aria-pressed={selected}
              className={`min-h-[92px] rounded-xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] ${
                selected
                  ? "border-[var(--stratiq-accent)] bg-[var(--stratiq-accent-soft)]"
                  : "border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] hover:border-[var(--stratiq-accent-border)]"
              }`}
              key={title}
              onClick={() => onChange(title)}
              type="button"
            >
              <span className="flex items-center justify-between gap-3">
                <strong className="text-[14px]">{title}</strong>
                {selected && <Check className="text-[var(--stratiq-accent)]" size={16} />}
              </span>
              <span className="mt-2 block text-[12px] leading-5 text-[var(--stratiq-muted)]">{description}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

function SummaryRow({
  label,
  value,
  onEdit,
}: {
  label: string
  value: string
  onEdit: () => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--stratiq-line)] px-4 py-3.5 last:border-0">
      <div className="min-w-0">
        <p className="m-0 text-[11px] text-[var(--stratiq-muted)]">{label}</p>
        <p className="mt-1 mb-0 truncate text-[13px] font-semibold">{value}</p>
      </div>
      <button
        className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg px-2 text-[12px] font-semibold text-[var(--stratiq-accent)] hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
        onClick={onEdit}
        type="button"
      >
        Edit <ChevronRight size={14} />
      </button>
    </div>
  )
}
