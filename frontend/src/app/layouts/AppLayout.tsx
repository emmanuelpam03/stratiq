import { useState } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"
import {
  BarChart3,
  Bell,
  Bot,
  BookOpen,
  CircleHelp,
  FlaskConical,
  LayoutDashboard,
  Link2,
  Menu,
  Moon,
  Settings,
  Sparkles,
  Sun,
  Workflow,
  X,
} from "lucide-react"
import { useThemeStore } from "@/stores/theme-store"
import { useNotificationsStore } from "@/features/notifications/notifications-store"

const navigationGroups = [
  {
    label: "Workspace",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/accounts", label: "Accounts", icon: Link2 },
      { to: "/my-bots", label: "My Bots", icon: Bot },
      { to: "/bot-studio", label: "Bot Studio", icon: Workflow },
    ],
  },
  {
    label: "Analysis",
    items: [
      { to: "/ai-intelligence", label: "AI Intelligence", icon: Sparkles },
      { to: "/strategy-lab", label: "Strategy Lab", icon: FlaskConical },
      { to: "/analytics", label: "Analytics", icon: BarChart3 },
      { to: "/trading-journal", label: "Trading Journal", icon: BookOpen },
    ],
  },
  {
    label: "Preferences",
    items: [
      { to: "/notifications", label: "Notifications", icon: Bell },
      { to: "/settings", label: "Settings", icon: Settings },
      { to: "/help-support", label: "Help & Support", icon: CircleHelp },
    ],
  },
]

const pageLabels = Object.fromEntries(
  navigationGroups.flatMap(({ items }) => items.map(({ to, label }) => [to, label])),
)

export function AppLayout() {
  const { theme, toggleTheme } = useThemeStore()
  const unreadNotifications = useNotificationsStore((state) => state.unreadCount)
  const location = useLocation()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const currentPage = pageLabels[location.pathname] ?? "Dashboard"

  return (
    <div className="min-h-screen bg-[var(--stratiq-page)] text-[var(--stratiq-text)]">
      {mobileNavOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/55 md:hidden"
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
        />
      )}
      <aside className={`${mobileNavOpen ? "flex" : "hidden"} fixed inset-y-0 left-0 z-50 w-[225px] flex-col border-r border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3.5 py-6 md:flex`}>
        <div className="mb-8 flex items-center justify-between px-2">
          <Link to="/dashboard" className="inline-flex items-center gap-2.5 text-[15px] font-extrabold tracking-[.08em] text-[var(--stratiq-text)]">
            <span className="text-[var(--stratiq-accent)]">◢</span> STRATIQ
          </Link>
          <button
            className="grid size-8 place-items-center rounded-lg text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] md:hidden"
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
          >
            <X size={17} />
          </button>
        </div>

        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto" aria-label="Main navigation">
          {navigationGroups.map(({ label, items }) => (
            <div key={label}>
              <p className="mb-1.5 px-3 text-[9px] font-bold uppercase tracking-[.15em] text-[var(--stratiq-subtle)]">{label}</p>
              <div className="space-y-0.5">
                {items.map(({ to, label: itemLabel, icon: Icon }) => (
                  <NavLink
                    className={({ isActive }) =>
                      `flex min-h-10 items-center gap-3 rounded-lg border-l-2 px-3 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] ${
                        isActive
                          ? "border-[var(--stratiq-accent)] bg-[var(--stratiq-raised)] text-[var(--stratiq-text)]"
                          : "border-transparent text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)]"
                      }`
                    }
                    end={to === "/dashboard"}
                    key={to}
                    onClick={() => setMobileNavOpen(false)}
                    to={to}
                  >
                    <Icon size={16} strokeWidth={1.8} />
                    <span className="min-w-0 flex-1">{itemLabel}</span>
                    {to === "/notifications" && unreadNotifications > 0 && (
                      <span
                        aria-label={`${unreadNotifications} unread notifications`}
                        className="min-w-5 rounded-full bg-[var(--stratiq-accent)] px-1.5 py-0.5 text-center text-[9px] font-bold leading-4 text-[var(--stratiq-button-text)]"
                      >
                        {unreadNotifications}
                      </span>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-5 flex items-center gap-2.5 border-t border-[var(--stratiq-line)] px-2 pt-4">
          <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-[var(--stratiq-raised)] text-[11px] font-bold text-[var(--stratiq-text)]">EM</span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-semibold">Emmanuel</span>
            <span className="mt-0.5 block text-[10px] text-[var(--stratiq-muted)]">Free plan</span>
          </span>
        </div>
      </aside>

      <div className="min-h-screen md:ml-[225px]">
        <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between gap-4 border-b border-[var(--stratiq-line)] bg-[var(--stratiq-page)] px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--stratiq-line)] text-[var(--stratiq-muted)] md:hidden"
              type="button"
              aria-label="Open navigation"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(true)}
            >
              <Menu size={18} />
            </button>
            <div className="truncate text-xs text-[var(--stratiq-muted)]">
              <span className="hidden sm:inline">Workspace&nbsp; / &nbsp;</span>
              <strong className="font-semibold text-[var(--stratiq-text)]">{currentPage}</strong>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-[var(--stratiq-line)] px-2.5 py-1.5 text-[9px] font-medium text-[var(--stratiq-muted)] sm:inline-flex">
              <span className="size-1.5 rounded-full bg-[var(--stratiq-accent)]" /> SAMPLE DATA
            </span>
            <Link
              className="grid size-9 place-items-center rounded-lg border border-[var(--stratiq-line)] text-[var(--stratiq-muted)] transition hover:bg-[var(--stratiq-surface)] hover:text-[var(--stratiq-text)]"
              to="/notifications"
              aria-label="Notifications"
            >
              <Bell size={16} />
            </Link>
            <button
              className="grid size-9 place-items-center rounded-lg border border-[var(--stratiq-line)] text-[var(--stratiq-muted)] transition hover:bg-[var(--stratiq-surface)] hover:text-[var(--stratiq-text)]"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  )
}
