import { Badge } from "@/components/ui/badge"
import type { ListingStatus } from "@/features/listings/types/listing.types"

const STATUS_CONFIG: Record<
  ListingStatus,
  { label: string; variant: "default" | "secondary" | "outline" | "destructive" }
> = {
  ACTIVE: { label: "Active", variant: "default" },
  PENDING: { label: "Pending", variant: "secondary" },
  SOLD: { label: "Sold", variant: "outline" },
  ARCHIVED: { label: "Archived", variant: "destructive" },
}

export function ListingStatusBadge({ status }: { status: ListingStatus }) {
  const config = STATUS_CONFIG[status]
  return <Badge variant={config.variant}>{config.label}</Badge>
}
