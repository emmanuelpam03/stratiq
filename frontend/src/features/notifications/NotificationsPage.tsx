import { useState } from "react"
import { Link } from "react-router-dom"
import { useNotificationsStore } from "@/features/notifications/notifications-store"
import { buttonClass } from "@/features/workspace/ui"

const filters = ["All", "Critical", "Warning", "Info"] as const

export function NotificationsPage() {
  const notifications = useNotificationsStore((state) => state.notifications)
  const markAllAsRead = useNotificationsStore((state) => state.markAllAsRead)
  const [filter, setFilter] = useState<(typeof filters)[number]>("All")
  const visible = notifications.filter((item) => filter === "All" || item.severity === filter)

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <label className="inline-flex items-center gap-2 text-[13px]">
          Show
          <select
            className="min-h-9 rounded-md border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-2.5 text-[13px]"
            value={filter}
            onChange={(event) => setFilter(event.target.value as (typeof filters)[number])}
          >
            {filters.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <button className={buttonClass} onClick={markAllAsRead} type="button">Mark all read</button>
        <Link className={buttonClass} to="/settings?tab=Preferences">Preferences</Link>
      </div>
      <section className="overflow-x-auto rounded-[11px] border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-[17px]">
        <h2 className="m-0 mb-2 text-[15px] font-semibold">Sample notifications</h2>
        <table className="w-full border-collapse text-[13px] whitespace-nowrap">
          <thead>
            <tr>
              {["Severity", "Event", "Related", "When"].map((header) => (
                <th className="border-b border-[var(--stratiq-line)] px-2 py-2.5 text-left font-medium text-[var(--stratiq-muted)]" key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.id}>
                <td className="border-b border-[var(--stratiq-line)] px-2 py-2.5">
                  {item.severity === "Critical" ? "✕ Critical" : item.severity === "Warning" ? "⚠ Warning" : "ℹ Info"}
                </td>
                <td className="border-b border-[var(--stratiq-line)] px-2 py-2.5">{item.unread ? "● " : ""}{item.event}</td>
                <td className="border-b border-[var(--stratiq-line)] px-2 py-2.5">{item.related}</td>
                <td className="border-b border-[var(--stratiq-line)] px-2 py-2.5">{item.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}
