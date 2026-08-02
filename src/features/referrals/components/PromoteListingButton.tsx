import { ShieldAlert, Megaphone, Check } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/features/auth/store/auth-store"
import { useReferrals } from "@/features/referrals/hooks/use-referrals"
import { usePromoteListing } from "@/features/referrals/hooks/use-promote-listing"
import { ApiError } from "@/shared/api/api-error"
import type { ListingDto } from "@/features/listings/types/listing.types"

export function PromoteListingButton({ listing }: { listing: ListingDto }) {
  const user = useAuthStore((s) => s.user)
  const { data } = useReferrals({ view: "mine" })
  const promote = usePromoteListing()

  if (!user || listing.sellerId === user.id) return null

  if (!user.roles.includes("PARTNER")) {
    return null
  }

  if (!user.isVerified) {
    return (
      <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <ShieldAlert className="size-4" />
        Verify your account to promote listings.
      </p>
    )
  }

  const existing = data?.items.find(
    (r) =>
      r.listingId === listing.id &&
      (r.status === "ACTIVE" || r.status === "BUYER_SUBMITTED"),
  )

  if (existing) {
    return (
      <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Check className="size-4" />
        You're promoting this listing.
      </p>
    )
  }

  return (
    <Button
      onClick={() => {
        promote.mutate(listing.id, {
          onSuccess: () => toast.success("You're now promoting this listing."),
          onError: (error) => {
            toast.error(
              error instanceof ApiError
                ? error.message
                : "Couldn't promote this listing.",
            )
          },
        })
      }}
      disabled={promote.isPending}
    >
      <Megaphone />
      {promote.isPending ? "Promoting…" : "Promote this listing"}
    </Button>
  )
}
