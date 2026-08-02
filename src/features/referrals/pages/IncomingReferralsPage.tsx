import { Skeleton } from "@/components/ui/skeleton"
import { RequireRole } from "@/shared/components/RequireRole"
import { ReferralCard } from "@/features/referrals/components/ReferralCard"
import { useReferrals } from "@/features/referrals/hooks/use-referrals"

function IncomingReferralsContent() {
  const { data, isLoading } = useReferrals({ view: "incoming" })

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4">
      <div>
        <h1 className="text-xl font-semibold">Incoming referrals</h1>
        <p className="text-sm text-muted-foreground">
          Partners promoting your listings and any buyers they've submitted.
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
            <ReferralCard
              key={referral.id}
              referral={referral}
              view="incoming"
            />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No partners are promoting your listings yet.
        </p>
      )}
    </div>
  )
}

export function IncomingReferralsPage() {
  return (
    <RequireRole role="SELLER">
      <IncomingReferralsContent />
    </RequireRole>
  )
}
