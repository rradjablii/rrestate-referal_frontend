import { Link } from "react-router-dom"
import { toast } from "sonner"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ReferralStatusBadge } from "@/features/referrals/components/ReferralStatusBadge"
import { BuyerLeadDialog } from "@/features/referrals/components/BuyerLeadDialog"
import { useCancelReferral } from "@/features/referrals/hooks/use-cancel-referral"
import { useUpdateReferralStatus } from "@/features/referrals/hooks/use-update-referral-status"
import type { ReferralDto } from "@/features/referrals/types/referral.types"

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function ReferralCard({
  referral,
  view,
}: {
  referral: ReferralDto
  view: "mine" | "incoming"
}) {
  const cancelReferral = useCancelReferral()
  const updateStatus = useUpdateReferralStatus(referral.id)

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <Link
            to={`/listings/${referral.listingId}`}
            className="font-medium hover:underline"
          >
            {referral.listingTitle}
          </Link>
          <p className="text-sm text-muted-foreground">
            {view === "mine"
              ? `Seller: ${referral.sellerName}`
              : `Partner: ${referral.partnerName}`}
          </p>
        </div>
        <ReferralStatusBadge status={referral.status} />
      </CardHeader>

      <CardContent className="space-y-1 text-sm text-muted-foreground">
        <p>
          {referral.commissionPercent}% commission on{" "}
          {formatCurrency(referral.listingPrice)}
        </p>
        {referral.buyerName && (
          <p>
            Buyer: {referral.buyerName} · {referral.buyerEmail}
            {referral.buyerPhone ? ` · ${referral.buyerPhone}` : ""}
          </p>
        )}
        {referral.commissionAmount !== null && (
          <p className="font-medium text-foreground">
            Commission earned: {formatCurrency(referral.commissionAmount)}
          </p>
        )}
      </CardContent>

      {view === "mine" && referral.status === "ACTIVE" && (
        <CardFooter className="gap-2">
          <BuyerLeadDialog
            referralId={referral.id}
            listingTitle={referral.listingTitle}
          />
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm">
                Cancel
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Cancel this promotion?</AlertDialogTitle>
                <AlertDialogDescription>
                  You'll stop promoting "{referral.listingTitle}" and lose
                  your claim on this referral.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep promoting</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    cancelReferral.mutate(referral.id, {
                      onSuccess: () => toast.success("Promotion cancelled."),
                    })
                  }}
                >
                  Cancel promotion
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardFooter>
      )}

      {view === "incoming" && referral.status === "BUYER_SUBMITTED" && (
        <CardFooter className="gap-2">
          <Button
            size="sm"
            disabled={updateStatus.isPending}
            onClick={() => {
              updateStatus.mutate(
                { status: "SALE_CONFIRMED" },
                {
                  onSuccess: () => toast.success("Sale confirmed!"),
                },
              )
            }}
          >
            Confirm sale
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={updateStatus.isPending}
            onClick={() => {
              updateStatus.mutate(
                { status: "DECLINED" },
                {
                  onSuccess: () => toast.success("Referral declined."),
                },
              )
            }}
          >
            Decline
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
