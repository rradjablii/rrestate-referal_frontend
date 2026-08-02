import { useNavigate } from "react-router-dom"
import { formatDistanceToNow } from "date-fns"
import { Bell } from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useNotifications } from "@/features/notifications/hooks/use-notifications"
import { useMarkNotificationRead } from "@/features/notifications/hooks/use-mark-notification-read"
import { useMarkAllRead } from "@/features/notifications/hooks/use-mark-all-read"
import type { NotificationDto } from "@/features/notifications/types/notification.types"

export function NotificationBell() {
  const navigate = useNavigate()
  const { data } = useNotifications()
  const markRead = useMarkNotificationRead()
  const markAllRead = useMarkAllRead()

  const items = data?.items ?? []
  const unreadCount = data?.unreadCount ?? 0

  function handleSelect(notification: NotificationDto) {
    if (!notification.isRead) {
      markRead.mutate(notification.id)
    }
    navigate(notification.link)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="relative flex size-8 items-center justify-center rounded-full outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label="Notifications"
        >
          <Bell className="size-4.5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex size-2 rounded-full bg-primary" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border px-3 py-2">
          <p className="text-sm font-medium">Notifications</p>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => markAllRead.mutate()}
              disabled={markAllRead.isPending}
            >
              Mark all read
            </Button>
          )}
        </div>
        <div className="max-h-80 overflow-y-auto">
          {items.length === 0 ? (
            <p className="p-4 text-center text-sm text-muted-foreground">
              You're all caught up.
            </p>
          ) : (
            items.map((notification) => (
              <button
                key={notification.id}
                type="button"
                onClick={() => handleSelect(notification)}
                className={cn(
                  "flex w-full flex-col items-start gap-0.5 border-b border-border px-3 py-2.5 text-left text-sm last:border-0 hover:bg-muted",
                  !notification.isRead && "bg-primary/5",
                )}
              >
                <span className="flex items-center gap-2">
                  {!notification.isRead && (
                    <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                  )}
                  {notification.message}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(notification.createdAt), {
                    addSuffix: true,
                  })}
                </span>
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
