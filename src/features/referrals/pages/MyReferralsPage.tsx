import { Skeleton } from "@/components/ui/skeleton"
import { RequireRole } from "@/shared/components/RequireRole"
import { ReferralCard } from "@/features/referrals/components/ReferralCard"
import { useReferrals } from "@/features/referrals/hooks/use-referrals"

function MyReferralsContent() {
  const { data, isLoading } = useReferrals({ view: "mine" })

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4">
      <div>
        <h1 className="text-xl font-semibold">My referrals</h1>
        <p className="text-sm text-muted-foreground">
          Listings you're promoting and the commission you stand to earn.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      ) : data && data.items.length > 0 ? (
        <div className="space-y-3">
          {data.items.map((referral) => (
            <ReferralCard key={referral.id} referral={referral} view="mine" />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">
          You're not promoting any listings yet. Browse listings and click
          "Promote this listing" to get started.
        </p>
      )}
    </div>
  )
}

export function MyReferralsPage() {
  return (
    <RequireRole role="PARTNER">
      <MyReferralsContent />
    </RequireRole>
  )
}
