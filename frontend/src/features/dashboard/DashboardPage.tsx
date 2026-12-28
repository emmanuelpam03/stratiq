import { Activity, Bot, Link2, ShieldCheck } from "lucide-react"

export function DashboardPage() {
  const cards = [
    { label: "Strategies", value: "0", icon: Bot },
    { label: "Connected accounts", value: "0", icon: Link2 },
    { label: "Risk status", value: "Not configured", icon: ShieldCheck },
  ]

  return (
    <div className="p-5 md:p-8">
      <div className="mb-8"><p className="text-sm text-slate-500">Workspace</p><h1 className="mt-1 text-2xl font-semibold">Dashboard</h1></div>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map(({ label, value, icon: Icon }) => (
          <section key={label} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0d131d]">
            <div className="flex items-center justify-between"><span className="text-sm text-slate-500">{label}</span><Icon size={18} className="text-slate-400" /></div>
            <p className="mt-5 text-2xl font-semibold">{value}</p>
          </section>
        ))}
      </div>
      <section className="mt-5 grid min-h-72 place-items-center rounded-lg border border-dashed border-slate-300 text-slate-400 dark:border-slate-800">
        <div className="text-center"><Activity className="mx-auto" size={24} /><p className="mt-3 text-sm">Trading performance data will appear here.</p></div>
      </section>
    </div>
  )
}
