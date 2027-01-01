import { lazy, Suspense } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { AppLayout } from "@/app/layouts/AppLayout"
import { LandingPage } from "@/features/marketing/LandingPage"
import { AuthPage } from "@/features/auth/AuthPage"

const DashboardPage = lazy(() =>
  import("@/features/dashboard/DashboardPage").then(({ DashboardPage }) => ({
    default: DashboardPage,
  })),
)
const AccountsPage = lazy(() =>
  import("@/features/accounts/AccountsPage").then(({ AccountsPage }) => ({
    default: AccountsPage,
  })),
)
const AccountDetailPage = lazy(() =>
  import("@/features/accounts/AccountDetailPage").then(({ AccountDetailPage }) => ({
    default: AccountDetailPage,
  })),
)
const MyBotsPage = lazy(() =>
  import("@/features/bots/MyBotsPage").then(({ MyBotsPage }) => ({
    default: MyBotsPage,
  })),
)
const BotDetailPage = lazy(() =>
  import("@/features/bots/BotDetailPage").then(({ BotDetailPage }) => ({
    default: BotDetailPage,
  })),
)
const BotStudioPage = lazy(() =>
  import("@/features/bot-studio/BotStudioPage").then(({ BotStudioPage }) => ({
    default: BotStudioPage,
  })),
)
const AIIntelligencePage = lazy(() =>
  import("@/features/ai-intelligence/AIIntelligencePage").then(({ AIIntelligencePage }) => ({
    default: AIIntelligencePage,
  })),
)
const StrategyLabPage = lazy(() =>
  import("@/features/strategy-lab/StrategyLabPage").then(({ StrategyLabPage }) => ({
    default: StrategyLabPage,
  })),
)
const AnalyticsPage = lazy(() =>
  import("@/features/analytics/AnalyticsPage").then(({ AnalyticsPage }) => ({
    default: AnalyticsPage,
  })),
)
const TradingJournalPage = lazy(() =>
  import("@/features/trading-journal/TradingJournalPage").then(({ TradingJournalPage }) => ({
    default: TradingJournalPage,
  })),
)
const NotificationsPage = lazy(() =>
  import("@/features/notifications/NotificationsPage").then(({ NotificationsPage }) => ({
    default: NotificationsPage,
  })),
)
const SettingsPage = lazy(() =>
  import("@/features/settings/SettingsPage").then(({ SettingsPage }) => ({
    default: SettingsPage,
  })),
)
const HelpSupportPage = lazy(() =>
  import("@/features/help-support/HelpSupportPage").then(({ HelpSupportPage }) => ({
    default: HelpSupportPage,
  })),
)
const OnboardingPage = lazy(() =>
  import("@/features/onboarding/OnboardingPage").then(({ OnboardingPage }) => ({
    default: OnboardingPage,
  })),
)

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/signin" element={<AuthPage />} />
        <Route path="/forgot" element={<AuthPage />} />
        <Route path="/reset" element={<AuthPage />} />
        <Route path="/verify" element={<AuthPage />} />
        <Route
          path="/onboarding"
          element={
            <Suspense fallback={<div className="grid min-h-screen place-items-center bg-[var(--stratiq-page)] text-sm text-[var(--stratiq-muted)]">Loading onboarding…</div>}>
              <OnboardingPage />
            </Suspense>
          }
        />
        <Route element={<AppLayout />}>
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading dashboard…</div>}>
                <DashboardPage />
              </Suspense>
            }
          />
          <Route
            path="/accounts"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading accounts…</div>}>
                <AccountsPage />
              </Suspense>
            }
          />
          <Route
            path="/accounts/:accountId"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading account…</div>}>
                <AccountDetailPage />
              </Suspense>
            }
          />
          <Route
            path="/my-bots"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading bots…</div>}>
                <MyBotsPage />
              </Suspense>
            }
          />
          <Route
            path="/my-bots/:botId"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading bot…</div>}>
                <BotDetailPage />
              </Suspense>
            }
          />
          <Route
            path="/bot-studio"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading Bot Studio…</div>}>
                <BotStudioPage />
              </Suspense>
            }
          />
          <Route
            path="/ai-intelligence"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading AI Intelligence…</div>}>
                <AIIntelligencePage />
              </Suspense>
            }
          />
          <Route
            path="/strategy-lab"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading Strategy Lab…</div>}>
                <StrategyLabPage />
              </Suspense>
            }
          />
          <Route
            path="/analytics"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading analytics…</div>}>
                <AnalyticsPage />
              </Suspense>
            }
          />
          <Route
            path="/trading-journal"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading Trading Journal…</div>}>
                <TradingJournalPage />
              </Suspense>
            }
          />
          <Route
            path="/notifications"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading notifications…</div>}>
                <NotificationsPage />
              </Suspense>
            }
          />
          <Route
            path="/settings"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading settings…</div>}>
                <SettingsPage />
              </Suspense>
            }
          />
          <Route
            path="/help-support"
            element={
              <Suspense fallback={<div className="p-8 text-sm text-[var(--stratiq-muted)]">Loading help centre…</div>}>
                <HelpSupportPage />
              </Suspense>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
