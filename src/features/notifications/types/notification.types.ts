export type NotificationType =
  | "BUYER_SUBMITTED"
  | "SALE_CONFIRMED"
  | "REFERRAL_DECLINED"

export interface NotificationDto {
  id: string
  userId: string
  type: NotificationType
  message: string
  link: string
  isRead: boolean
  createdAt: string
}

export interface ListNotificationsResponseDto {
  items: NotificationDto[]
  unreadCount: number
}
