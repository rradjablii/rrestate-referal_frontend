import { useAuthStore } from "@/features/auth/store/auth-store"
import { RolesCard } from "@/features/account/components/RolesCard"
import { VerificationCard } from "@/features/account/components/VerificationCard"

export function AccountPage() {
  const user = useAuthStore((s) => s.user)

  if (!user) return null

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-4">
      <div>
        <h1 className="text-xl font-semibold">Account settings</h1>
        <p className="text-sm text-muted-foreground">{user.email}</p>
      </div>

      <VerificationCard user={user} />
      <RolesCard user={user} />
    </div>
  )
}
