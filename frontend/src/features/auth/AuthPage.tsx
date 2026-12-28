import { useState, type FormEvent } from "react"
import { Link, useLocation } from "react-router-dom"
import { ArrowLeft, ArrowRight, Eye, EyeOff, Moon, Sun, TrendingUp } from "lucide-react"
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

const getPasswordStrength = (password: string) =>
  [
    password.length > 7,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /\W/.test(password),
  ].filter(Boolean).length

const inputClass =
  "mt-1.5 min-h-11 w-full rounded-lg border border-[var(--auth-line)] bg-[var(--auth-surface)] px-3 text-sm text-[var(--auth-text)] placeholder:text-[var(--auth-subtle)] focus-visible:border-[var(--auth-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--auth-accent)]"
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
      className="auth-page min-h-screen bg-[var(--auth-page)] px-5 text-sm leading-[1.55] text-[var(--auth-text)]"
      data-theme={theme}
    >
      <div className="absolute top-5 right-5">
        <button
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--auth-line)] px-3 text-xs text-[var(--auth-muted)] transition hover:bg-[var(--auth-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--auth-accent)]"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>

      <section className="mx-auto grid w-full max-w-[420px] content-center gap-4 py-[6vh]">
        <Link
          className="mb-2 inline-flex w-fit items-center gap-2.5 font-bold tracking-[.08em] text-[var(--auth-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--auth-accent)]"
          to="/"
        >
          <span className="grid size-8 place-items-center rounded-lg border border-[rgba(123,156,255,.32)] bg-[var(--auth-accent-soft)] text-[var(--auth-accent)]">
            <TrendingUp size={19} />
          </span>
          STRATIQ
        </Link>

        <div>
          <h1 className="mb-1 text-[25px] leading-tight font-semibold tracking-[-.03em]">{title}</h1>
          {view === "signup" && (
            <p className="mt-2 mb-0 text-sm text-[var(--auth-muted)]">Create a workspace for your trading strategies.</p>
          )}
          {view === "signin" && (
            <p className="mt-2 mb-0 text-sm text-[var(--auth-muted)]">Welcome back to your Stratiq workspace.</p>
          )}
        </div>

        {view === "signup" && (
          <form className="grid gap-3" onSubmit={handleSubmit}>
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
          <form className="grid gap-3" onSubmit={handleSubmit}>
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
          <form className="grid gap-3" onSubmit={handleSubmit}>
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
          <form className="grid gap-3" onSubmit={handleSubmit}>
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
          <p className={`m-0 text-xs ${notice.type === "error" ? "text-[var(--auth-error)]" : "text-[var(--auth-accent)]"}`} role="status" aria-live="polite">
            {notice.message}
          </p>
        )}
        <p className="m-0 border-t border-[var(--auth-line)] pt-3 text-xs leading-5 text-[var(--auth-subtle)]">
          Prototype only: authentication is not connected. Do not enter a real password; credentials are not sent or saved.
        </p>
      </section>
    </main>
  )
}
