import { Link } from "react-router-dom"
import { toast } from "sonner"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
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
import { RequireRole } from "@/shared/components/RequireRole"
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge"
import { CommissionBadge } from "@/features/listings/components/CommissionBadge"
import { useListings } from "@/features/listings/hooks/use-listings"
import { useDeleteListing } from "@/features/listings/hooks/use-delete-listing"
import { useAuthStore } from "@/features/auth/store/auth-store"

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price)
}

function MyListingsContent() {
  const user = useAuthStore((s) => s.user)
  const { data, isLoading } = useListings({ sellerId: user?.id })
  const deleteListing = useDeleteListing()

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">My listings</h1>
        <Button asChild>
          <Link to="/listings/new">
            <Plus />
            New listing
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : data && data.items.length > 0 ? (
        <div className="space-y-3">
          {data.items.map((listing) => (
            <div
              key={listing.id}
              className="flex items-center justify-between gap-4 rounded-lg border border-border p-4"
            >
              <Link to={`/listings/${listing.id}`} className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate font-medium">{listing.title}</p>
                  <ListingStatusBadge status={listing.status} />
                </div>
                <div className="mt-1 flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">
                    {formatPrice(listing.price)}
                  </span>
                  <CommissionBadge
                    commissionPercent={listing.commissionPercent}
                  />
                </div>
              </Link>
              <div className="flex shrink-0 items-center gap-2">
                <Button asChild variant="outline" size="icon">
                  <Link to={`/listings/${listing.id}/edit`}>
                    <Pencil />
                  </Link>
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" size="icon">
                      <Trash2 />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete this listing?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action can't be undone. "{listing.title}" will be
                        removed from RR Estate.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => {
                          deleteListing.mutate(listing.id, {
                            onSuccess: () => toast.success("Listing deleted."),
                          })
                        }}
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">
          You haven't published any listings yet.
        </p>
      )}
    </div>
  )
}

export function MyListingsPage() {
  return (
    <RequireRole role="SELLER">
      <MyListingsContent />
    </RequireRole>
  )
}
