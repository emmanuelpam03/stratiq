import { Link } from "react-router-dom"
import { ArrowLeft, Construction } from "lucide-react"

export function WorkspacePlaceholder({ title }: { title: string }) {
  return (
    <main className="grid min-h-[calc(100vh-70px)] place-items-center px-5 py-12">
      <section className="w-full max-w-md rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-6 text-center sm:p-8">
        <span className="mx-auto grid size-11 place-items-center rounded-xl bg-[var(--stratiq-raised)] text-[var(--stratiq-accent)]">
          <Construction size={20} />
        </span>
        <p className="mt-5 mb-1 text-[10px] font-semibold uppercase tracking-[.13em] text-[var(--stratiq-subtle)]">Workspace</p>
        <h1 className="m-0 text-xl font-semibold tracking-[-.03em]">{title}</h1>
        <p className="mt-2 mb-0 text-sm leading-6 text-[var(--stratiq-muted)]">
          This section is not part of the dashboard prototype yet.
        </p>
        <Link
          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--stratiq-line)] px-3 text-xs font-medium text-[var(--stratiq-text)] transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--stratiq-accent)]"
          to="/dashboard"
        >
          <ArrowLeft size={14} /> Back to dashboard
        </Link>
      </section>
    </main>
  )
}
