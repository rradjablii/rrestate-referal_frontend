import { Badge } from "@/components/ui/badge"
import type { Role } from "@/features/auth/types/auth.types"

const ROLE_LABELS: Record<Role, string> = {
  BUYER: "Buyer",
  SELLER: "Seller",
  PARTNER: "Partner",
}

export function RoleBadge({ role }: { role: Role }) {
  return <Badge variant="secondary">{ROLE_LABELS[role]}</Badge>
}
