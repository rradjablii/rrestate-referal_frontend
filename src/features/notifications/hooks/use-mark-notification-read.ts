import { useMutation, useQueryClient } from "@tanstack/react-query"
import { notificationsApi } from "@/features/notifications/api/notifications.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useMarkNotificationRead() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) =>
      notificationsApi.markRead(accessToken ?? "", id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] })
    },
  })
}
