import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { Role } from "@/features/auth/types/auth.types"

export function RequireRole({
  role,
  children,
}: {
  role: Role
  children: ReactNode
}) {
  const user = useAuthStore((s) => s.user)

  if (!user?.roles.includes(role)) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 p-8 text-center">
        <ShieldAlert className="size-8 text-muted-foreground" />
        <h2 className="font-medium">This action requires the {role.toLowerCase()} role</h2>
        <p className="text-sm text-muted-foreground">
          Your account doesn't currently have the {role.toLowerCase()} role.
          Role self-service is coming soon.
        </p>
        <Button asChild variant="outline">
          <Link to="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    )
  }

  return <>{children}</>
}
