import type {
  NotificationDto,
  NotificationType,
} from "@/features/notifications/types/notification.types"

const NOTIFICATIONS_KEY = "rr_estate_mock_notifications"

function readNotifications(): NotificationDto[] {
  const raw = localStorage.getItem(NOTIFICATIONS_KEY)
  return raw ? (JSON.parse(raw) as NotificationDto[]) : []
}

function writeNotifications(notifications: NotificationDto[]) {
  localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications))
}

function generateId(): string {
  return crypto.randomUUID()
}

export const mockNotificationsDb = {
  listForUser(userId: string): NotificationDto[] {
    return readNotifications()
      .filter((n) => n.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },

  create(input: {
    userId: string
    type: NotificationType
    message: string
    link: string
  }): NotificationDto {
    const notifications = readNotifications()
    const notification: NotificationDto = {
      id: generateId(),
      userId: input.userId,
      type: input.type,
      message: input.message,
      link: input.link,
      isRead: false,
      createdAt: new Date().toISOString(),
    }
    notifications.unshift(notification)
    writeNotifications(notifications)
    return notification
  },

  markRead(id: string, userId: string): NotificationDto | undefined {
    const notifications = readNotifications()
    const index = notifications.findIndex(
      (n) => n.id === id && n.userId === userId,
    )
    if (index === -1) return undefined

    notifications[index] = { ...notifications[index], isRead: true }
    writeNotifications(notifications)
    return notifications[index]
  },

  markAllRead(userId: string): number {
    const notifications = readNotifications()
    let updated = 0
    const next = notifications.map((n) => {
      if (n.userId === userId && !n.isRead) {
        updated += 1
        return { ...n, isRead: true }
      }
      return n
    })
    writeNotifications(next)
    return updated
  },
}
