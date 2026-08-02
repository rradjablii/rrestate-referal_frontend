import { Percent } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function CommissionBadge({
  commissionPercent,
  className,
}: {
  commissionPercent: number
  className?: string
}) {
  return (
    <Badge
      className={cn(
        "gap-1 border-transparent bg-primary/10 text-primary",
        className,
      )}
    >
      <Percent className="size-3" />
      {commissionPercent}% commission
    </Badge>
  )
}
