import { sleep } from "@/shared/lib/sleep"
import { ApiError } from "@/shared/api/api-error"
import { mockDb } from "@/features/auth/api/mock-db"
import { mockNotificationsDb } from "@/features/notifications/api/mock-notifications-db"
import type { ListNotificationsResponseDto } from "@/features/notifications/types/notification.types"

const MOCK_LATENCY_MS = 200

function requireUser(accessToken: string) {
  const user = mockDb.userFromToken(accessToken)
  if (!user) {
    throw new ApiError(401, "UNAUTHORIZED", "Session expired.")
  }
  return user
}

// Mock implementation today; swap the bodies below for `apiClient` calls
// against the real Spring Boot endpoints without changing call sites.
export const notificationsApi = {
  async list(accessToken: string): Promise<ListNotificationsResponseDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const items = mockNotificationsDb.listForUser(user.id)
    return { items, unreadCount: items.filter((n) => !n.isRead).length }
  },

  async markRead(accessToken: string, id: string): Promise<void> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const notification = mockNotificationsDb.markRead(id, user.id)
    if (!notification) {
      throw new ApiError(404, "NOT_FOUND", "Notification not found.")
    }
  },

  async markAllRead(accessToken: string): Promise<{ updated: number }> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    return { updated: mockNotificationsDb.markAllRead(user.id) }
  },
}
