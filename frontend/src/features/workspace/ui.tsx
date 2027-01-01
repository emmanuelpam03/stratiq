import { useEffect, useId, useState, type ReactNode } from "react"
import type { AccountEnv } from "@/features/workspace/workspace-store"

export const fieldClass =
  "min-h-10 rounded-[10px] border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 text-sm text-[var(--stratiq-text)] outline-none focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"

export const buttonClass =
  "inline-flex min-h-10 items-center justify-center rounded-[10px] border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 text-sm font-medium tracking-[-0.01em] text-[var(--stratiq-text)] transition hover:border-[var(--stratiq-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] disabled:cursor-default disabled:opacity-50"

export const primaryButtonClass =
  "inline-flex min-h-10 items-center justify-center rounded-[10px] border border-[var(--stratiq-accent)] bg-[var(--stratiq-accent)] px-3.5 text-sm font-semibold tracking-[-0.01em] text-[var(--stratiq-button-text)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] disabled:cursor-default disabled:opacity-50"

export function money(value: number) {
  const negative = value < 0
  return (
    <span className={`num ${negative ? "text-[var(--stratiq-red)]" : "text-[var(--stratiq-green)]"}`}>
      {negative ? "▼ −" : "▲ +"}${Math.abs(value).toFixed(2)}
    </span>
  )
}

export function formatMoney(value: number) {
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function EnvTag({ env }: { env: AccountEnv }) {
  const live = env === "LIVE"
  return (
    <span className={`rounded-full border border-dashed px-2.5 py-1 text-xs font-semibold tracking-[0.04em] ${live ? "border-[var(--stratiq-amber)] text-[var(--stratiq-amber)]" : "border-[var(--stratiq-accent)] text-[var(--stratiq-text)]"}`}>
      {live ? "● LIVE" : "◌ DEMO"}
    </span>
  )
}

export function Panel({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className="min-w-0 overflow-x-auto rounded-2xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-5">
      <h2 className="m-0 mb-4 text-[17px] font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function Kpis({ items }: { items: Array<[string, ReactNode]> }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {items.map(([label, value]) => (
        <div className="rounded-2xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-4 py-4" key={label}>
          <span className="eyebrow">{label}</span>
          <b className="num mt-2 block text-[22px] font-medium tracking-[-0.04em]">{value}</b>
        </div>
      ))}
    </div>
  )
}

export function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value?: string
  options: string[]
  onChange?: (value: string) => void
}) {
  const id = useId()
  return (
    <label className="inline-flex items-center gap-2 text-sm text-[var(--stratiq-muted)]" htmlFor={id}>
      {label}
      <select
        className={fieldClass}
        id={id}
        value={value ?? options[0]}
        onChange={(event) => onChange?.(event.target.value)}
      >
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

export function StatusLine({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--stratiq-line)] py-3 text-sm last:border-0">
      <span className="text-[var(--stratiq-muted)]">{label}</span>
      <b>{value}</b>
    </div>
  )
}

export function DetailTile({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-xl border border-[var(--stratiq-line)] p-4">
      <small className="eyebrow">{label}</small>
      <b className="num mt-2 block text-lg font-medium">{value}</b>
    </div>
  )
}

export function Bars({ title, rows }: { title: string; rows: Array<[string, number]> }) {
  return (
    <Panel title={title}>
      <div className="grid gap-2">
        {rows.map(([label, value]) => (
          <div className="flex flex-wrap items-center gap-2" key={label}>
            <span className="w-28 shrink-0 text-sm">{label}</span>
            <span
              className="inline-block h-2.5 rounded-sm"
              style={{
                width: Math.max(8, Math.abs(value) / 2),
                background: value < 0 ? "var(--stratiq-red)" : "var(--stratiq-green)",
              }}
            />
            {money(value)}
          </div>
        ))}
      </div>
    </Panel>
  )
}

const rangePoints: Record<string, number> = { "1D": 12, "1W": 14, "1M": 30, "3M": 45, "6M": 60, "1Y": 80 }

export function EquityChart({ title }: { title: string }) {
  const [range, setRange] = useState("1M")
  const [tip, setTip] = useState("Hover for values")
  const count = rangePoints[range]
  const points = Array.from({ length: count }, (_, index) =>
    Math.round(10000 + (index * 240) / (count - 1) + Math.sin(index * 1.7) * 90 * Math.sin((Math.PI * index) / (count - 1))),
  )
  const y = (value: number) => 120 - ((value - 9850) / 500) * 110
  const path = points.map((value, index) => `${index * 600 / (count - 1)} ${y(value)}`).join("L")

  return (
    <Panel title={title}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {Object.keys(rangePoints).map((item) => (
          <button className={item === range ? primaryButtonClass : buttonClass} key={item} onClick={() => setRange(item)} type="button">{item}</button>
        ))}
        <span className="text-sm text-[var(--stratiq-muted)]">{tip}</span>
      </div>
      <svg
        viewBox="0 0 600 140"
        width="100%"
        role="img"
        aria-label={`${title} chart`}
        onMouseMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect()
          const index = Math.round(((event.clientX - bounds.left) / bounds.width) * (points.length - 1))
          const value = points[Math.min(points.length - 1, Math.max(0, index))]
          setTip(`Point ${index + 1}: $${value} (P/L $${value - 10000})`)
        }}
        onMouseLeave={() => setTip("Hover for values")}
      >
        <g stroke="var(--stratiq-line)">
          <path d="M0 20H600M0 70H600M0 120H600" />
        </g>
        <path d={`M${path}`} fill="none" stroke="var(--stratiq-accent)" strokeWidth="2" />
        <g fill="var(--stratiq-muted)" fontFamily="IBM Plex Mono, ui-monospace, monospace" fontSize="11">
          <text y="17">$10,300</text>
          <text y="117">$9,850</text>
          <text y="136">{range} ago</text>
          <text x="575" y="136">Now</text>
        </g>
      </svg>
    </Panel>
  )
}

export function DataTable({
  headers,
  rows,
  onRow,
}: {
  headers: string[]
  rows: ReactNode[][]
  onRow?: (index: number) => void
}) {
  const [sort, setSort] = useState<{ column: number; direction: number } | null>(null)
  const indexed = rows.map((row, index) => ({ row, index }))
  const sorted = [...indexed].sort((left, right) => {
    if (!sort) return 0
    const read = (row: ReactNode[]) => String(row[sort.column] ?? "").replace(/[▲+$ ]|▼ /g, "").replace("−", "-")
    return sort.direction * read(left.row).localeCompare(read(right.row), undefined, { numeric: true })
  })

  return (
    <table className="w-full border-collapse text-sm whitespace-nowrap">
      <thead>
        <tr>
          {headers.map((header, column) => (
            <th
              className="cursor-pointer border-b border-[var(--stratiq-line)] px-2 py-3 text-left text-xs font-semibold tracking-[0.08em] text-[var(--stratiq-muted)] uppercase"
              key={header}
              onClick={() => setSort({ column, direction: sort?.column === column && sort.direction === 1 ? -1 : 1 })}
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map(({ row, index }) => (
          <tr
            className={onRow ? "cursor-pointer hover:bg-[var(--stratiq-accent-soft)]" : undefined}
            key={index}
            onClick={() => onRow?.(index)}
          >
            {row.map((cell, cellIndex) => (
              <td className="border-b border-[var(--stratiq-line)] px-2 py-3" key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function useNotice() {
  const [notice, setNotice] = useState("")
  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2500)
    return () => window.clearTimeout(timeout)
  }, [notice])
  return { notice, say: setNotice }
}

export function Notice({ message }: { message: string }) {
  if (!message) return null
  return (
    <div className="fixed right-4 bottom-4 z-[80] rounded-xl bg-[var(--stratiq-accent)] px-4 py-2.5 text-sm font-medium text-[var(--stratiq-button-text)]" role="status">
      {message}
    </div>
  )
}

export function Dialog({
  open,
  title,
  children,
  confirmLabel,
  onClose,
  onConfirm,
}: {
  open: boolean
  title: string
  children: ReactNode
  confirmLabel?: string
  onClose: () => void
  onConfirm?: () => void
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4" role="presentation" onClick={onClose}>
      <div
        className="grid w-[min(460px,92vw)] gap-4 rounded-2xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-5 text-[var(--stratiq-text)]"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="m-0 text-lg font-semibold">{title}</h2>
        <div className="text-sm leading-relaxed">{children}</div>
        <div className="flex flex-wrap gap-2">
          <button className={buttonClass} onClick={onClose} type="button">Close</button>
          {confirmLabel && <button className={primaryButtonClass} onClick={onConfirm} type="button">{confirmLabel}</button>}
        </div>
      </div>
    </div>
  )
}
