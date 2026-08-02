import { Link } from "react-router-dom"
import { Skeleton } from "@/components/ui/skeleton"
import { useEarningsSummary } from "@/features/earnings/hooks/use-earnings-summary"
import { PartnerEarningsCards } from "@/features/earnings/components/PartnerEarningsCards"
import { SellerEarningsCards } from "@/features/earnings/components/SellerEarningsCards"

export function EarningsPage() {
  const { data, isLoading } = useEarningsSummary()

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-4">
      <div>
        <h1 className="text-xl font-semibold">Earnings</h1>
        <p className="text-sm text-muted-foreground">
          Commission earned as a partner and paid out as a seller.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : (
        <>
          {data?.partner && (
            <div className="space-y-3">
              <PartnerEarningsCards summary={data.partner} />
              <Link
                to="/referrals/mine"
                className="text-sm text-muted-foreground underline underline-offset-4"
              >
                View my referrals
              </Link>
            </div>
          )}

          {data?.seller && (
            <div className="space-y-3">
              <SellerEarningsCards summary={data.seller} />
              <Link
                to="/referrals/incoming"
                className="text-sm text-muted-foreground underline underline-offset-4"
              >
                View incoming referrals
              </Link>
            </div>
          )}

          {!data?.partner && !data?.seller && (
            <p className="py-12 text-center text-sm text-muted-foreground">
              Add a Partner or Seller role to your account to start tracking
              earnings.
            </p>
          )}
        </>
      )}
    </div>
  )
}
