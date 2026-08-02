import { useQuery } from "@tanstack/react-query"
import { notificationsApi } from "@/features/notifications/api/notifications.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useNotifications() {
  const accessToken = useAuthStore((s) => s.accessToken)

  return useQuery({
    queryKey: ["notifications"],
    queryFn: () => notificationsApi.list(accessToken ?? ""),
    enabled: !!accessToken,
    refetchInterval: 15_000,
  })
}
