import { useState } from "react"
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom"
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
  PanelLeft,
  Settings,
  Sparkles,
  Workflow,
  X,
} from "lucide-react"
import { useThemeStore } from "@/stores/theme-store"
import { useNotificationsStore } from "@/features/notifications/notifications-store"
import { Dialog, Notice, buttonClass, fieldClass, useNotice } from "@/features/workspace/ui"

const navigationGroups = [
  {
    label: "Workspace",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/accounts", label: "Accounts", icon: Link2 },
      { to: "/my-bots", label: "My Bots", icon: Bot },
    ],
  },
  {
    label: "Trading",
    items: [
      { to: "/bot-studio", label: "Bot Studio", icon: Workflow },
      { to: "/ai-intelligence", label: "AI Intelligence", icon: Sparkles },
      { to: "/strategy-lab", label: "Strategy Lab", icon: FlaskConical },
    ],
  },
  {
    label: "Insights",
    items: [
      { to: "/analytics", label: "Analytics", icon: BarChart3 },
      { to: "/trading-journal", label: "Trading Journal", icon: BookOpen },
      { to: "/notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    label: "Preferences",
    items: [
      { to: "/settings", label: "Settings", icon: Settings },
      { to: "/help-support", label: "Help & Support", icon: CircleHelp },
    ],
  },
]

const pages = navigationGroups.flatMap(({ items }) => items)

function pageTitle(pathname: string) {
  if (pathname.startsWith("/accounts/")) return "Account overview"
  if (pathname.startsWith("/my-bots/")) return "Bot overview"
  return pages.find((page) => page.to === pathname)?.label ?? "Dashboard"
}

export function AppLayout() {
  const { theme, toggleTheme } = useThemeStore()
  const unreadNotifications = useNotificationsStore((state) => state.unreadCount)
  const location = useLocation()
  const navigate = useNavigate()
  const { notice, say } = useNotice()
  const [pageSearch, setPageSearch] = useState("")
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const currentPage = pageTitle(location.pathname)

  const goToPage = (value: string) => {
    const match = pages.find((page) => page.label.toLowerCase().includes(value.trim().toLowerCase()))
    if (value.trim() && match) navigate(match.to)
    else if (value.trim()) say("No page matches")
    setPageSearch("")
  }

  return (
    <div className="workspace-app min-h-screen bg-[var(--stratiq-page)] text-[var(--stratiq-text)]">
      {mobileNavOpen && (
        <button
          className="fixed inset-0 z-40 bg-black/55 md:hidden"
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
        />
      )}
      <aside className={`${mobileNavOpen ? "flex" : "hidden"} fixed inset-y-0 left-0 z-50 w-[232px] ${collapsed ? "md:w-14" : ""} flex-col border-r border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 py-[18px] md:flex`}>
        <label className={`${collapsed ? "md:sr-only" : ""} mb-4 block px-2 text-[13px]`} htmlFor="workspace-switcher">
          <select
            className={`${fieldClass} w-full ${collapsed ? "md:hidden" : ""}`}
            id="workspace-switcher"
            defaultValue="Personal workspace"
            onChange={(event) => say(`Switched to ${event.target.value}`)}
          >
            <option>Personal workspace</option>
            <option>Demo sandbox</option>
          </select>
          {collapsed && <span className="sr-only">Workspace</span>}
        </label>
        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto" aria-label="Main">
          {navigationGroups.map(({ label, items }) => (
            <div key={label}>
              <small className={`mb-1.5 block px-3 text-[10px] font-bold tracking-[.09em] text-[var(--stratiq-muted)] uppercase ${collapsed ? "md:sr-only" : ""}`}>{label}</small>
              <div className="space-y-0.5">
                {items.map(({ to, label: itemLabel, icon: Icon }) => (
                  <NavLink
                    className={({ isActive }) =>
                      `flex min-h-11 items-center gap-3 rounded-[8px] px-3 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] ${
                        isActive
                          ? "bg-[var(--stratiq-page)] text-[var(--stratiq-text)] shadow-[inset_3px_0_0_var(--stratiq-accent)]"
                          : "text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)]"
                      }`
                    }
                    end={to === "/dashboard"}
                    key={to}
                    onClick={() => setMobileNavOpen(false)}
                    title={itemLabel}
                    to={to}
                  >
                    <Icon size={16} strokeWidth={1.7} />
                    <span className={`min-w-0 flex-1 ${collapsed ? "md:hidden" : ""}`}>{itemLabel}{to === "/notifications" && unreadNotifications > 0 ? ` (${unreadNotifications})` : ""}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <button
          className="mt-3 grid size-8 place-items-center self-end text-[var(--stratiq-muted)] md:hidden"
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileNavOpen(false)}
        >
          <X size={17} />
        </button>
      </aside>

      <div className={`min-h-screen ${collapsed ? "md:ml-14" : "md:ml-[232px]"}`}>
        <header className="sticky top-0 z-30 flex min-h-[62px] flex-wrap items-center gap-2 border-b border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-4 py-3 sm:px-[22px]">
          <button
            className={buttonClass + " md:hidden"}
            type="button"
            aria-label="Menu"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu size={16} />
          </button>
          <button
            className={buttonClass + " hidden md:inline-flex"}
            type="button"
            aria-label="Collapse sidebar"
            onClick={() => setCollapsed((value) => !value)}
          >
            <PanelLeft size={16} />
          </button>
          <span className="min-w-0 truncate text-[14px] text-[var(--stratiq-muted)]">
            Workspace / <strong className="font-semibold text-[var(--stratiq-text)]">{currentPage}</strong>
          </span>
          <input
            className={`${fieldClass} ml-auto hidden w-[170px] sm:block`}
            list="workspace-pages"
            aria-label="Search pages"
            placeholder="Search pages"
            value={pageSearch}
            onChange={(event) => {
              const value = event.target.value
              setPageSearch(value)
              if (pages.some((page) => page.label.toLowerCase() === value.trim().toLowerCase())) goToPage(value)
            }}
          />
          <datalist id="workspace-pages">
            {pages.map(({ label }) => <option key={label} value={label} />)}
          </datalist>
          <Link className={buttonClass} to="/notifications" aria-label="Notifications"><Bell size={16} /></Link>
          <button className={buttonClass} type="button" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} onClick={toggleTheme}>Theme</button>
          <Link className={buttonClass} to="/help-support" aria-label="Help">?</Link>
          <button className={buttonClass} type="button" aria-label="Account menu" onClick={() => setAccountOpen(true)}>EM</button>
        </header>
        <main className="workspace-main mx-auto grid w-full max-w-[1600px] content-start gap-4 px-4 py-6 sm:px-6">
          <div>
            <h1 className="m-0 text-[28px] leading-tight font-bold tracking-[-.032em]">{currentPage}</h1>
            <span className="text-[14px] text-[var(--stratiq-muted)]">Prototype with sample data. No live broker connection.</span>
          </div>
          <Outlet />
        </main>
      </div>
      <Dialog
        open={accountOpen}
        title="Account"
        confirmLabel="Open settings"
        onClose={() => setAccountOpen(false)}
        onConfirm={() => { setAccountOpen(false); navigate("/settings") }}
      >
        <div className="flex flex-wrap gap-2">
          <button className={buttonClass} type="button" onClick={() => { setAccountOpen(false); navigate("/") }}>Sign out</button>
          <button className={buttonClass} type="button" onClick={() => { setAccountOpen(false); navigate("/signin") }}>Simulate expired session</button>
        </div>
      </Dialog>
      <Notice message={notice} />
    </div>
  )
}
