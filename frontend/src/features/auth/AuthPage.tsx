import { useState, type FormEvent } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
} from "lucide-react"
import { useThemeStore } from "@/stores/theme-store"
import "./AuthPage.css"

type AuthView = "signup" | "signin" | "forgot" | "reset" | "verify" | "onboarding"
type Notice = { message: string; type: "error" | "info" }

const authViews: Record<string, AuthView> = {
  "/signup": "signup",
  "/signin": "signin",
  "/forgot": "forgot",
  "/reset": "reset",
  "/verify": "verify",
  "/onboarding": "onboarding",
}

const viewDescriptions: Record<AuthView, string> = {
  signup: "Create a workspace for your trading strategies.",
  signin: "Welcome back to your Stratiq workspace.",
  forgot: "We’ll help you get back into your workspace.",
  reset: "Choose a new password for your account.",
  verify: "One last step before you get started.",
  onboarding: "Set up your workspace around the way you trade.",
}

const getPasswordStrength = (password: string) =>
  [
    password.length > 7,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /\W/.test(password),
  ].filter(Boolean).length

const inputClass =
  "mt-1.5 min-h-12 w-full rounded-xl border border-[var(--auth-line)] bg-[var(--auth-page)] px-3.5 text-sm text-[var(--auth-text)] transition placeholder:text-[var(--auth-subtle)] focus-visible:border-[var(--auth-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--auth-accent)]"
const primaryButtonClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[var(--auth-accent)] bg-[var(--auth-accent)] px-4 text-sm font-semibold text-[var(--auth-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--auth-accent)] disabled:cursor-not-allowed disabled:opacity-50"
const secondaryButtonClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[var(--auth-line)] bg-transparent px-4 text-sm font-medium text-[var(--auth-text)] transition hover:bg-[var(--auth-surface)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--auth-accent)] disabled:cursor-not-allowed disabled:opacity-50"
const textLinkClass =
  "font-medium text-[var(--auth-accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--auth-accent)]"

function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  autoComplete: string
}) {
  const [visible, setVisible] = useState(false)

  return (
    <label className="block text-sm font-medium text-[var(--auth-text)]" htmlFor={id}>
      {label}
      <span className="relative mt-1.5 flex">
        <input
          className={`${inputClass} mt-0 pr-12`}
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          required
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          className="absolute inset-y-0 right-0 inline-flex items-center justify-center px-3 text-[var(--auth-muted)] hover:text-[var(--auth-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--auth-accent)]"
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={visible}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </span>
    </label>
  )
}

function PasswordStrength({ password }: { password: string }) {
  const strength = getPasswordStrength(password)
  const labels = ["Use 8+ characters, mixed case, a number and a symbol.", "Too weak", "Weak", "Good", "Strong"]
  return (
    <div className="mt-2" aria-live="polite">
      <meter
        className="h-2 w-full overflow-hidden rounded-full accent-[var(--auth-accent)]"
        min={0}
        max={4}
        value={strength}
        aria-label="Password strength"
      />
      <p className="mt-1 mb-0 text-xs text-[var(--auth-muted)]">{labels[strength]}</p>
    </div>
  )
}

export function AuthPage() {
  const location = useLocation()
  const view = authViews[location.pathname] ?? "signin"

  return <AuthScreen key={location.pathname} view={view} />
}

function AuthScreen({ view }: { view: AuthView }) {
  const { theme, toggleTheme } = useThemeStore()
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [notice, setNotice] = useState<Notice | null>(null)
  const [onboardingStep, setOnboardingStep] = useState(1)

  const setInfo = (message: string) => setNotice({ message, type: "info" })
  const clearNotice = () => setNotice(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearNotice()

    if (view === "signup" && !acceptedTerms) {
      setNotice({ message: "Accept the terms to continue.", type: "error" })
      return
    }

    if ((view === "signup" || view === "reset") && getPasswordStrength(password) < 3) {
      setNotice({ message: "Choose a stronger password.", type: "error" })
      return
    }

    if ((view === "signup" || view === "reset") && password !== confirmPassword) {
      setNotice({ message: "Passwords do not match.", type: "error" })
      return
    }

    const messages: Record<Exclude<AuthView, "verify" | "onboarding">, string> = {
      signup: "Account creation is not connected yet. Your details were not sent or saved.",
      signin: "Sign-in is not connected yet. Your credentials were not checked or saved.",
      forgot: "Password reset is not connected yet. No reset email was sent.",
      reset: "Password reset is not connected yet. Your password was not changed.",
    }

    if (view !== "verify" && view !== "onboarding") {
      setInfo(messages[view])
    }
  }

  const title = {
    signup: "Create your account",
    signin: "Sign in",
    forgot: "Forgot password",
    reset: "Reset password",
    verify: "Verify your email",
    onboarding: ["Welcome", "Your trading experience", "What do you trade?", "Connect cTrader", "You’re ready"][onboardingStep - 1],
  }[view]

  return (
    <main
      className="auth-page relative isolate min-h-screen overflow-hidden bg-[var(--auth-page)] px-5 text-sm leading-[1.55] text-[var(--auth-text)]"
      data-theme={theme}
    >
      <header className="relative z-10 mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between border-b border-[var(--auth-line)]">
        <Link
          className="inline-flex items-center gap-2.5 font-bold tracking-[.08em] text-[var(--auth-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--auth-accent)]"
          to="/"
        >
          <span className="grid size-8 place-items-center rounded-lg border border-[var(--auth-accent-border)] bg-[var(--auth-accent-soft)] text-[var(--auth-accent)]">
            <TrendingUp size={19} />
          </span>
          STRATIQ
        </Link>
        <div className="flex items-center gap-3">
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--auth-line)] px-3 text-xs text-[var(--auth-muted)] transition hover:bg-[var(--auth-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--auth-accent)]"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <Link className="hidden text-xs text-[var(--auth-muted)] hover:text-[var(--auth-text)] sm:block" to="/">Back to site</Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 content-center gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(440px,.92fr)] lg:gap-16 lg:py-16">
        <aside className="hidden max-w-[620px] flex-col justify-center gap-8 lg:flex">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--auth-line)] bg-[var(--auth-surface)] px-3 py-1.5 text-[10px] font-semibold tracking-[.13em] text-[var(--auth-accent)]">
              <Sparkles size={13} /> BUILT FOR DELIBERATE TRADING
            </p>
            <h2 className="max-w-[600px] text-[clamp(42px,4.6vw,62px)] leading-[1.04] font-semibold tracking-[-.055em]">
              Make your next move <span className="text-[var(--auth-accent)]">with clarity.</span>
            </h2>
            <p className="mt-5 max-w-[510px] text-base leading-7 text-[var(--auth-muted)]">
              Build your rules, test them first, and stay in control of every decision along the way.
            </p>
          </div>

          <div className="max-w-[550px] rounded-2xl border border-[var(--auth-line)] bg-[var(--auth-surface)] p-5 shadow-[0_24px_70px_rgba(0,0,0,.2)]">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="mb-1 text-[9px] font-bold tracking-[.15em] text-[var(--auth-subtle)]">STRATEGY BUILDER</p>
                <p className="m-0 text-sm font-semibold">A clear plan, before a trade.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--auth-line)] px-2.5 py-1 text-[9px] font-semibold text-[var(--auth-muted)]">
                <span className="size-1.5 rounded-full bg-[var(--auth-accent)]" /> SAMPLE
              </span>
            </div>
            <div className="grid gap-2">
              <div className="flex items-center gap-3 rounded-xl border border-[var(--auth-line)] bg-[var(--auth-page)] p-3.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--auth-accent-soft)] text-[10px] font-bold text-[var(--auth-accent)]">IF</span>
                <span><small className="block text-[9px] font-semibold tracking-[.1em] text-[var(--auth-subtle)]">ENTRY CONDITION</small><b className="mt-0.5 block text-xs font-medium">RSI (14) is below 30</b></span>
              </div>
              <div className="ml-7 flex h-4 items-center border-l border-dashed border-[var(--auth-accent)] pl-3 text-[9px] font-semibold tracking-[.1em] text-[var(--auth-accent)]">AND</div>
              <div className="flex items-center gap-3 rounded-xl border border-[var(--auth-line)] bg-[var(--auth-page)] p-3.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--auth-accent-soft)] text-[10px] font-bold text-[var(--auth-accent)]">IF</span>
                <span><small className="block text-[9px] font-semibold tracking-[.1em] text-[var(--auth-subtle)]">TREND FILTER</small><b className="mt-0.5 block text-xs font-medium">Price is above EMA (200)</b></span>
              </div>
              <div className="ml-7 flex h-4 items-center border-l border-dashed border-[var(--auth-accent)] pl-3"><ArrowDown size={13} className="text-[var(--auth-accent)]" /></div>
              <div className="flex items-center gap-3 rounded-xl border border-[var(--auth-green-line)] bg-[var(--auth-green-soft)] p-3.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--auth-green-soft)] text-[var(--auth-green)]"><TrendingUp size={16} /></span>
                <span><small className="block text-[9px] font-semibold tracking-[.1em] text-[var(--auth-green)]">THEN</small><b className="mt-0.5 block text-xs font-medium">Open a buy position</b></span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--auth-line)] pt-4 text-[10px] text-[var(--auth-muted)]">
              <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-[var(--auth-accent)]" /> Risk rules stay visible</span>
              <span>Illustrative strategy logic</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-[var(--auth-muted)]">
            <span className="inline-flex items-center gap-2"><Check size={14} className="text-[var(--auth-accent)]" /> Test before going live</span>
            <span className="inline-flex items-center gap-2"><Check size={14} className="text-[var(--auth-accent)]" /> Set limits that fit you</span>
          </div>
        </aside>

        <div className="w-full max-w-[520px] justify-self-center rounded-2xl border border-[var(--auth-line)] bg-[var(--auth-surface)] p-6 shadow-[0_24px_80px_rgba(0,0,0,.28)] sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 text-[9px] font-bold tracking-[.14em] text-[var(--auth-accent)]">
                <ShieldCheck size={13} /> STRATIQ ACCOUNT
              </p>
              <h1 className="mb-1 text-[27px] leading-tight font-semibold tracking-[-.04em]">{title}</h1>
              <p className="m-0 mt-2 text-sm leading-6 text-[var(--auth-muted)]">{viewDescriptions[view]}</p>
            </div>
            <span className="mt-1 hidden size-10 shrink-0 place-items-center rounded-xl border border-[var(--auth-line)] bg-[var(--auth-page)] text-[var(--auth-accent)] sm:grid">
              <ShieldCheck size={19} />
            </span>
          </div>

          {(view === "signup" || view === "signin") && (
            <div className="mb-5 grid grid-cols-2 rounded-xl border border-[var(--auth-line)] bg-[var(--auth-page)] p-1">
              <Link
                className={`rounded-lg py-2 text-center text-xs font-semibold transition ${view === "signin" ? "bg-[var(--auth-surface)] text-[var(--auth-text)] shadow-sm" : "text-[var(--auth-muted)] hover:text-[var(--auth-text)]"}`}
                to="/signin"
                aria-current={view === "signin" ? "page" : undefined}
              >
                Sign in
              </Link>
              <Link
                className={`rounded-lg py-2 text-center text-xs font-semibold transition ${view === "signup" ? "bg-[var(--auth-surface)] text-[var(--auth-text)] shadow-sm" : "text-[var(--auth-muted)] hover:text-[var(--auth-text)]"}`}
                to="/signup"
                aria-current={view === "signup" ? "page" : undefined}
              >
                Create account
              </Link>
            </div>
          )}

        {view === "signup" && (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium" htmlFor="full-name">
              Full name
              <input className={inputClass} id="full-name" name="name" autoComplete="name" required value={fullName} onChange={(event) => { setFullName(event.target.value); clearNotice() }} />
            </label>
            <label className="block text-sm font-medium" htmlFor="signup-email">
              Email address
              <input className={inputClass} id="signup-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); clearNotice() }} />
            </label>
            <div>
              <PasswordField id="signup-password" label="Password" value={password} onChange={(value) => { setPassword(value); clearNotice() }} autoComplete="new-password" />
              <PasswordStrength password={password} />
            </div>
            <PasswordField id="confirm-password" label="Confirm password" value={confirmPassword} onChange={(value) => { setConfirmPassword(value); clearNotice() }} autoComplete="new-password" />
            <label className="flex items-start gap-2 text-xs leading-5 text-[var(--auth-muted)]">
              <input
                className="mt-1 size-4 shrink-0 accent-[var(--auth-accent)]"
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(event) => { setAcceptedTerms(event.target.checked); clearNotice() }}
              />
              <span>I accept the Terms of Service and acknowledge the risk disclosure.</span>
            </label>
            <button className={primaryButtonClass} type="submit">Create account <ArrowRight size={16} /></button>
            <button className={secondaryButtonClass} type="button" disabled>Continue with Google (coming later)</button>
            <p className="m-0 text-center text-sm text-[var(--auth-muted)]">
              Have an account? <Link className={textLinkClass} to="/signin">Sign in</Link>
            </p>
          </form>
        )}

        {view === "signin" && (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium" htmlFor="signin-email">
              Email address
              <input className={inputClass} id="signin-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); clearNotice() }} />
            </label>
            <PasswordField id="signin-password" label="Password" value={password} onChange={(value) => { setPassword(value); clearNotice() }} autoComplete="current-password" />
            <div className="flex items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-[var(--auth-muted)]">
                <input className="size-4 accent-[var(--auth-accent)]" type="checkbox" />
                Remember me
              </label>
              <Link className={textLinkClass} to="/forgot">Forgot password?</Link>
            </div>
            <button className={primaryButtonClass} type="submit">Sign in <ArrowRight size={16} /></button>
            <button className={secondaryButtonClass} type="button" disabled>Continue with Google (coming later)</button>
            <p className="m-0 text-center text-sm text-[var(--auth-muted)]">
              New here? <Link className={textLinkClass} to="/signup">Create an account</Link>
            </p>
          </form>
        )}

        {view === "forgot" && (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <p className="m-0 mb-1 text-sm text-[var(--auth-muted)]">Enter the email address associated with your account. We’ll send a reset link if the service is available.</p>
            <label className="block text-sm font-medium" htmlFor="reset-email">
              Email address
              <input className={inputClass} id="reset-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); clearNotice() }} />
            </label>
            <button className={primaryButtonClass} type="submit">Send reset link <ArrowRight size={16} /></button>
            <Link className="inline-flex items-center justify-center gap-2 py-1 text-sm text-[var(--auth-muted)] hover:text-[var(--auth-text)]" to="/signin"><ArrowLeft size={15} /> Return to sign in</Link>
          </form>
        )}

        {view === "reset" && (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <p className="m-0 mb-1 text-sm text-[var(--auth-muted)]">Choose a new password for your Stratiq account.</p>
            <div>
              <PasswordField id="new-password" label="New password" value={password} onChange={(value) => { setPassword(value); clearNotice() }} autoComplete="new-password" />
              <PasswordStrength password={password} />
            </div>
            <PasswordField id="confirm-new-password" label="Confirm new password" value={confirmPassword} onChange={(value) => { setConfirmPassword(value); clearNotice() }} autoComplete="new-password" />
            <button className={primaryButtonClass} type="submit">Update password <ArrowRight size={16} /></button>
            <Link className="inline-flex items-center justify-center gap-2 py-1 text-sm text-[var(--auth-muted)] hover:text-[var(--auth-text)]" to="/signin"><ArrowLeft size={15} /> Return to sign in</Link>
          </form>
        )}

        {view === "verify" && (
          <div className="grid gap-3">
            <p className="m-0 text-sm text-[var(--auth-muted)]">
              Open the verification link sent to <strong className="font-semibold text-[var(--auth-text)]">{email || "your email address"}</strong>.
            </p>
            <div className="rounded-lg border border-[var(--auth-line)] bg-[var(--auth-surface)] p-3 text-xs leading-5 text-[var(--auth-muted)]">
              Authentication is not connected yet. No verification email has been sent.
            </div>
            <button className={secondaryButtonClass} type="button" onClick={() => setInfo("Verification is not connected yet. No email was sent.")}>Resend verification email</button>
            <Link className="text-center text-sm text-[var(--auth-muted)] hover:text-[var(--auth-text)]" to="/signup">Change email address</Link>
            <Link className={primaryButtonClass} to="/onboarding">Preview onboarding <ArrowRight size={16} /></Link>
          </div>
        )}

        {view === "onboarding" && (
          <div className="grid gap-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-[var(--auth-muted)]">
                <span>Step {onboardingStep} of 5</span>
                <span>{onboardingStep * 20}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--auth-line)]">
                <div className="h-full rounded-full bg-[var(--auth-accent)] transition-all" style={{ width: `${onboardingStep * 20}%` }} />
              </div>
            </div>
            {onboardingStep === 1 && <p className="m-0 text-sm text-[var(--auth-muted)]">Build rules without code, backtest them and review your trading with AI.</p>}
            {onboardingStep === 2 && (
              <fieldset className="grid gap-2 border-0 p-0">
                <legend className="mb-2 text-sm font-medium">How would you describe your trading experience?</legend>
                {["Beginner", "Intermediate", "Advanced"].map((level) => (
                  <label className="flex items-center gap-2 rounded-lg border border-[var(--auth-line)] bg-[var(--auth-surface)] p-3 text-sm" key={level}>
                    <input className="size-4 accent-[var(--auth-accent)]" name="experience" type="radio" />
                    {level}
                  </label>
                ))}
              </fieldset>
            )}
            {onboardingStep === 3 && (
              <fieldset className="grid gap-2 border-0 p-0">
                <legend className="mb-2 text-sm font-medium">What do you trade?</legend>
                {["Forex", "Gold and precious metals", "Indices", "Other instruments"].map((instrument) => (
                  <label className="flex items-center gap-2 rounded-lg border border-[var(--auth-line)] bg-[var(--auth-surface)] p-3 text-sm" key={instrument}>
                    <input className="size-4 accent-[var(--auth-accent)]" type="checkbox" />
                    {instrument}
                  </label>
                ))}
              </fieldset>
            )}
            {onboardingStep === 4 && (
              <div className="grid gap-3">
                <p className="m-0 text-sm text-[var(--auth-muted)]">Connect cTrader through its own authorisation flow. Stratiq never asks for your broker password.</p>
                <div className="rounded-lg border border-[var(--auth-line)] bg-[var(--auth-surface)] p-3 text-xs leading-5 text-[var(--auth-muted)]">
                  Demo accounts use virtual funds. Live accounts hold real money and carry risk.
                </div>
                <button className={secondaryButtonClass} type="button" onClick={() => setInfo("Broker authorisation is not configured yet.")}>Connect cTrader</button>
              </div>
            )}
            {onboardingStep === 5 && <p className="m-0 text-sm text-[var(--auth-muted)]">Your workspace preview is ready. Your choices are not saved in this prototype.</p>}
            {notice && <p className={`m-0 text-xs ${notice.type === "error" ? "text-[var(--auth-error)]" : "text-[var(--auth-accent)]"}`} role="status" aria-live="polite">{notice.message}</p>}
            <div className="flex gap-2">
              {onboardingStep > 1 && <button className={secondaryButtonClass} type="button" onClick={() => { setOnboardingStep(onboardingStep - 1); clearNotice() }}>Back</button>}
              <button
                className={primaryButtonClass}
                type="button"
                onClick={() => {
                  clearNotice()
                  if (onboardingStep < 5) setOnboardingStep(onboardingStep + 1)
                  else setInfo("Onboarding is not connected yet. Your choices were not saved.")
                }}
              >
                {onboardingStep === 5 ? "Finish setup" : "Continue"} <ArrowRight size={16} />
              </button>
            </div>
            {onboardingStep < 5 && <button className="py-1 text-xs text-[var(--auth-muted)] hover:text-[var(--auth-text)]" type="button" onClick={() => { setOnboardingStep(onboardingStep + 1); clearNotice() }}>Skip this step</button>}
          </div>
        )}

        {notice && view !== "onboarding" && (
          <p className={`m-0 rounded-xl border px-3 py-2.5 text-xs leading-5 ${notice.type === "error" ? "border-[var(--auth-error)]/30 bg-[var(--auth-error)]/5 text-[var(--auth-error)]" : "border-[var(--auth-accent)]/30 bg-[var(--auth-accent-soft)] text-[var(--auth-accent)]"}`} role="status" aria-live="polite">
            {notice.message}
          </p>
        )}
          <div className="mt-1 flex items-start gap-2.5 rounded-xl border border-[var(--auth-line)] bg-[var(--auth-page)] px-3 py-3 text-[11px] leading-5 text-[var(--auth-muted)]">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[var(--auth-accent)]" />
            <p className="m-0">Prototype only: authentication is not connected. Do not enter a real password; credentials are not sent or saved.</p>
          </div>
          </div>
      </section>
      <footer className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 border-t border-[var(--auth-line)] py-4 text-[10px] text-[var(--auth-subtle)]">
        <span>© 2026 Stratiq</span>
        <span>Trading involves risk. Simulated performance is not a guarantee of future results.</span>
      </footer>
    </main>
  )
}
