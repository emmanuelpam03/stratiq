import { create } from "zustand"
import { notificationSampleData, type AppNotification } from "@/features/notifications/notifications-sample-data"

interface NotificationsState {
  notifications: AppNotification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  dismiss: (id: string) => void
}

const countUnread = (notifications: AppNotification[]) =>
  notifications.reduce((total, notification) => total + Number(notification.unread), 0)

export const useNotificationsStore = create<NotificationsState>((set) => ({
  notifications: [...notificationSampleData.notifications],
  unreadCount: countUnread(notificationSampleData.notifications),
  markAsRead: (id) => set((state) => {
    const notification = state.notifications.find((item) => item.id === id)
    if (!notification?.unread) return state
    const notifications = state.notifications.map((item) =>
      item.id === id ? { ...item, unread: false } : item,
    )
    return { notifications, unreadCount: countUnread(notifications) }
  }),
  markAllAsRead: () => set((state) => {
    if (state.unreadCount === 0) return state
    const notifications = state.notifications.map((item) => ({ ...item, unread: false }))
    return { notifications, unreadCount: 0 }
  }),
  dismiss: (id) => set((state) => {
    if (!state.notifications.some((item) => item.id === id)) return state
    const notifications = state.notifications.filter((item) => item.id !== id)
    return { notifications, unreadCount: countUnread(notifications) }
  }),
}))
