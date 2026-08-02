import { Badge } from "@/components/ui/badge"
import type { ReferralStatus } from "@/features/referrals/types/referral.types"

const STATUS_CONFIG: Record<
  ReferralStatus,
  { label: string; variant: "default" | "secondary" | "outline" | "destructive" }
> = {
  ACTIVE: { label: "Promoting", variant: "secondary" },
  BUYER_SUBMITTED: { label: "Buyer submitted", variant: "default" },
  SALE_CONFIRMED: { label: "Sale confirmed", variant: "outline" },
  DECLINED: { label: "Declined", variant: "destructive" },
  CANCELLED: { label: "Cancelled", variant: "destructive" },
}

export function ReferralStatusBadge({ status }: { status: ReferralStatus }) {
  const config = STATUS_CONFIG[status]
  return <Badge variant={config.variant}>{config.label}</Badge>
}
