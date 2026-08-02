import { useCurrentUserSync } from "@/features/auth/hooks/use-current-user"

export function AuthSync() {
  useCurrentUserSync()
  return null
}
