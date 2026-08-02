import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PartnerEarningsSummary } from "@/features/earnings/types/earnings.types"

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function PartnerEarningsCards({
  summary,
}: {
  summary: PartnerEarningsSummary
}) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-medium text-muted-foreground">
        As a Partner
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-normal text-muted-foreground">
              Total earned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">
              {formatCurrency(summary.totalEarned)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-normal text-muted-foreground">
              Pending confirmation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{summary.pendingCount}</p>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(summary.pendingValue)} potential
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-normal text-muted-foreground">
              Active promotions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{summary.activeCount}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
