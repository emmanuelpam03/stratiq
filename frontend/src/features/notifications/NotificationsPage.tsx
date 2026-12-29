import { useEffect, useMemo, useState } from "react"
import {
  ArrowRight,
  Bell,
  Check,
  CheckCheck,
  CircleAlert,
  CircleCheck,
  Clock3,
  Link2,
  Pause,
  RefreshCw,
  Settings,
  Sparkles,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react"
import {
  notificationSampleData,
  type NotificationCategory,
  type NotificationIcon,
} from "@/features/notifications/notifications-sample-data"
import { useNotificationsStore } from "@/features/notifications/notifications-store"

type NotificationFilter = "All" | "Unread" | NotificationCategory
type NotificationSort = "newest" | "oldest"

const filters: NotificationFilter[] = ["All", "Unread", "Trading", "Bots", "Accounts", "System"]

const notificationIcons: Record<NotificationIcon, LucideIcon> = {
  trade: TrendingUp,
  pause: Pause,
  alert: CircleAlert,
  check: Check,
  sync: RefreshCw,
  settings: Settings,
  insight: Sparkles,
  account: Link2,
}

const toneStyles = {
  success: "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]",
  warning: "bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]",
  danger: "bg-[var(--stratiq-red-soft)] text-[var(--stratiq-red)]",
  neutral: "bg-[var(--stratiq-raised)] text-[var(--stratiq-accent)]",
}

export function NotificationsPage() {
  const [filter, setFilter] = useState<NotificationFilter>("All")
  const [sort, setSort] = useState<NotificationSort>("newest")
  const [notice, setNotice] = useState("")
  const notifications = useNotificationsStore((state) => state.notifications)
  const unreadCount = useNotificationsStore((state) => state.unreadCount)
  const markAsRead = useNotificationsStore((state) => state.markAsRead)
  const markAllAsRead = useNotificationsStore((state) => state.markAllAsRead)
  const dismiss = useNotificationsStore((state) => state.dismiss)

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(""), 2400)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const visibleNotifications = useMemo(() => {
    const matching = notifications.filter((notification) => {
      if (filter === "All") return true
      if (filter === "Unread") return notification.unread
      return notification.category === filter
    })
    return matching.sort((first, second) =>
      sort === "newest"
        ? second.sortOrder - first.sortOrder
        : first.sortOrder - second.sortOrder,
    )
  }, [filter, notifications, sort])

  const notify = (message: string) => setNotice(message)
  const todayCount = notificationSampleData.todayCount

  return (
    <main className="min-w-0">
      <div className="mx-auto w-full max-w-[1250px] px-4 pt-6 pb-8 sm:px-6 sm:pt-7 lg:px-8">
        <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="m-0 text-[23px] leading-tight font-bold tracking-[-.04em] sm:text-[27px]">Notifications</h1>
            <p className="mt-1.5 mb-0 text-xs text-[var(--stratiq-muted)]">
              Stay up to date with your accounts, bots and trading activity.
            </p>
          </div>
          <button
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-3 text-[10px] font-medium transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stratiq-accent)] disabled:cursor-not-allowed disabled:opacity-50"
            disabled={unreadCount === 0}
            onClick={() => {
              markAllAsRead()
              notify("All notifications marked as read.")
            }}
            type="button"
          >
            <CheckCheck size={14} /> Mark all as read
          </button>
        </div>

        <section className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Notification summary">
          <SummaryCard label="Total notifications" value={notifications.length} icon={Bell} tone="accent" />
          <SummaryCard label="Unread" value={unreadCount} icon={CircleAlert} tone="amber" />
          <SummaryCard label="Today" value={todayCount} icon={CircleCheck} tone="green" />
        </section>

        <div className="mb-3 flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center">
          <div className="flex max-w-full gap-1 overflow-x-auto rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-1" role="group" aria-label="Filter notifications">
            {filters.map((item) => (
              <button
                aria-pressed={filter === item}
                className={`min-h-8 shrink-0 rounded-md px-2.5 text-[9px] transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--stratiq-accent)] sm:px-3 sm:text-[10px] ${
                  filter === item
                    ? "bg-[var(--stratiq-accent)] font-semibold text-[var(--stratiq-button-text)]"
                    : "text-[var(--stratiq-muted)] hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)]"
                }`}
                key={item}
                onClick={() => setFilter(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex w-full shrink-0 gap-2 sm:w-auto">
            <label className="sr-only" htmlFor="notification-sort">Sort notifications</label>
            <select
              className="min-h-9 min-w-0 flex-1 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-2.5 text-[10px] text-[var(--stratiq-text)] outline-none focus:border-[var(--stratiq-accent)] sm:flex-none"
              id="notification-sort"
              onChange={(event) => setSort(event.target.value as NotificationSort)}
              value={sort}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
            <button
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-2.5 text-[10px] font-medium transition hover:bg-[var(--stratiq-raised)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
              onClick={() => notify("Notification delivery preferences are available in Settings.")}
              type="button"
            >
              <Settings size={13} /> Preferences
            </button>
          </div>
        </div>

        {visibleNotifications.length ? (
          <section className="grid gap-2.5" aria-label={`${filter} notifications`} aria-live="polite">
            {visibleNotifications.map((notification) => {
              const Icon = notificationIcons[notification.icon]
              return (
                <article
                  className={`grid min-w-0 grid-cols-[36px_minmax(0,1fr)] items-start gap-x-3 gap-y-2 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-3.5 sm:grid-cols-[40px_minmax(0,1fr)_auto] sm:gap-x-3.5 sm:p-4 ${
                    notification.unread ? "border-l-[3px] border-l-[var(--stratiq-accent)] bg-[linear-gradient(90deg,var(--stratiq-accent-soft),transparent_45%),var(--stratiq-surface)] pl-[13px]" : ""
                  }`}
                  key={notification.id}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-lg sm:size-10 ${toneStyles[notification.tone]}`}>
                    <Icon size={17} strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="m-0 text-[11px] font-semibold sm:text-xs">{notification.title}</h2>
                      {notification.unread && <span className="size-1.5 rounded-full bg-[var(--stratiq-accent)]" aria-label="Unread" />}
                    </div>
                    <p className="mt-1 mb-0 text-[10px] leading-[1.65] text-[var(--stratiq-muted)] sm:text-[11px]">{notification.description}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[9px] text-[var(--stratiq-muted)]">
                      <span className="inline-flex items-center gap-1"><Clock3 size={11} />{notification.timeLabel}</span>
                      <span className="rounded-full bg-[var(--stratiq-raised)] px-2 py-0.5">{notification.category}</span>
                    </div>
                  </div>
                  <div className="col-start-2 flex items-center gap-1 sm:col-start-auto sm:pt-0.5">
                    <button
                      className="rounded-md px-2 py-1.5 text-[9px] text-[var(--stratiq-muted)] transition hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)] disabled:cursor-default disabled:opacity-45"
                      disabled={!notification.unread}
                      onClick={() => {
                        markAsRead(notification.id)
                        notify("Notification marked as read.")
                      }}
                      type="button"
                    >
                      Mark read
                    </button>
                    <button
                      aria-label={`Dismiss ${notification.title}`}
                      className="grid size-7 place-items-center rounded-md text-[var(--stratiq-muted)] transition hover:bg-[var(--stratiq-raised)] hover:text-[var(--stratiq-text)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
                      onClick={() => {
                        dismiss(notification.id)
                        notify("Notification dismissed.")
                      }}
                      type="button"
                    >
                      <X size={13} />
                    </button>
                  </div>
                </article>
              )
            })}
          </section>
        ) : (
          <section className="rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] px-4 py-12 text-center" aria-live="polite">
            <Bell className="mx-auto mb-2 text-[var(--stratiq-subtle)]" size={22} />
            <h2 className="m-0 text-sm font-semibold">No notifications here</h2>
            <p className="mt-1 mb-0 text-[10px] text-[var(--stratiq-muted)]">You’re all caught up for this filter.</p>
          </section>
        )}

        <section className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-4 sm:flex-row sm:items-center sm:px-5">
          <div>
            <h2 className="m-0 text-sm font-semibold">Notification preferences</h2>
            <p className="mt-1 mb-0 text-[10px] leading-5 text-[var(--stratiq-muted)]">
              Choose which updates STRATIQ should send you and how you receive them.
            </p>
          </div>
          <button
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] px-3 text-[10px] font-medium transition hover:border-[var(--stratiq-accent-border)] focus-visible:outline-2 focus-visible:outline-[var(--stratiq-accent)]"
            onClick={() => notify("Notification preference settings selected.")}
            type="button"
          >
            Manage preferences <ArrowRight size={13} />
          </button>
        </section>

        <p className="mt-3 mb-0 text-[9px] leading-5 text-[var(--stratiq-muted)]">{notificationSampleData.sourceLabel} Read and dismiss actions affect this preview only.</p>
      </div>

      {notice && (
        <div
          className="fixed right-4 bottom-4 z-[60] max-w-[calc(100vw-2rem)] rounded-lg border border-[var(--stratiq-line)] bg-[var(--stratiq-raised)] px-4 py-3 text-xs text-[var(--stratiq-text)] shadow-xl sm:right-6"
          role="status"
        >
          {notice}
        </div>
      )}
    </main>
  )
}

function SummaryCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string
  value: number
  icon: LucideIcon
  tone: "accent" | "amber" | "green"
}) {
  const iconStyle = {
    accent: "bg-[var(--stratiq-accent-soft)] text-[var(--stratiq-accent)]",
    amber: "bg-[var(--stratiq-amber-soft)] text-[var(--stratiq-amber)]",
    green: "bg-[var(--stratiq-green-soft)] text-[var(--stratiq-green)]",
  }[tone]

  return (
    <article className="flex items-center gap-3 rounded-xl border border-[var(--stratiq-line)] bg-[var(--stratiq-surface)] p-3.5 sm:p-4">
      <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${iconStyle}`}>
        <Icon size={18} />
      </span>
      <div>
        <p className="mb-0.5 text-[10px] text-[var(--stratiq-muted)]">{label}</p>
        <p className="m-0 text-xl leading-tight font-bold">{value}</p>
      </div>
    </article>
  )
}
