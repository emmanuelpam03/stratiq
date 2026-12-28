import { NavLink, Outlet } from "react-router-dom"
import { BarChart3, LayoutDashboard, Link2, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useThemeStore } from "@/stores/theme-store"

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/accounts", label: "Accounts", icon: Link2 },
]

export function AppLayout() {
  const { theme, toggleTheme } = useThemeStore()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-[#090d14] dark:text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-4 md:block dark:border-slate-800 dark:bg-[#0d131d]">
        <div className="flex h-12 items-center gap-2 px-2">
          <div className="grid size-8 place-items-center rounded-md bg-blue-600 text-white"><BarChart3 size={18} /></div>
          <div><strong>STRATIQ</strong><p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Strategy terminal</p></div>
        </div>
        <nav className="mt-8 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-md px-3 py-2 text-sm ${isActive ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400" : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"}`}>
              <Icon size={17} />{label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="md:pl-64">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
          <div className="md:hidden font-bold">STRATIQ</div>
          <span className="hidden text-sm text-slate-500 md:block">Foundation workspace</span>
          <Button variant="ghost" className="size-10 p-0" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
        </header>
        <Outlet />
      </main>
    </div>
  )
}
