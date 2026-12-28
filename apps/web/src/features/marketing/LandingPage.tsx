import { ArrowRight, Bot, LineChart, ShieldCheck } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function LandingPage() {
  return (
    <main className="min-h-screen bg-[#090d14] text-white">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-3"><div className="grid size-9 place-items-center rounded-md bg-blue-600"><LineChart size={20} /></div><div><strong>STRATIQ</strong><p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Your strategy. Engineered.</p></div></div>
        <Link to="/dashboard"><Button variant="outline">Open workspace</Button></Link>
      </nav>
      <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-blue-400">Trading strategy infrastructure</p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">Build with discipline. Trade with clarity.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">STRATIQ brings strategy design, account connectivity, risk analysis and performance intelligence into one focused workspace.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/dashboard"><Button className="h-12 px-6">Explore dashboard <ArrowRight className="ml-2" size={18} /></Button></Link>
            <Button variant="outline" className="h-12 px-6">View architecture</Button>
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0d131d] p-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4"><span className="text-sm font-medium">Strategy overview</span><span className="rounded-full border border-slate-700 px-2 py-1 text-[10px] uppercase text-slate-400">Foundation</span></div>
          <div className="grid grid-cols-3 gap-3 py-5">
            {[["Strategies","—"],["Connected accounts","—"],["Open positions","—"]].map(([label, value]) => <div key={label} className="rounded-lg border border-slate-800 p-3"><p className="text-xl font-semibold">{value}</p><p className="mt-1 text-xs text-slate-500">{label}</p></div>)}
          </div>
          <div className="grid h-48 place-items-center rounded-lg border border-dashed border-slate-800 text-slate-600"><Bot size={28} /></div>
        </div>
      </section>
      <section className="border-t border-slate-800"><div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-3">{["Visual strategy studio","Broker account connectivity","Risk and performance analysis"].map((item, index) => <div key={item} className="flex items-center gap-3 text-sm text-slate-300"><ShieldCheck size={18} className="text-blue-400" /><span>{item}</span>{index === 0 && <span className="ml-auto text-xs text-slate-600">COMING NEXT</span>}</div>)}</div></section>
    </main>
  )
}
