import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { Skeleton } from "@/components/ui/skeleton"
import { ListingForm } from "@/features/listings/components/ListingForm"
import { useListing } from "@/features/listings/hooks/use-listing"
import { useUpdateListing } from "@/features/listings/hooks/use-update-listing"
import { useAuthStore } from "@/features/auth/store/auth-store"
import { ApiError } from "@/shared/api/api-error"

export function EditListingPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const { data: listing, isLoading } = useListing(id)
  const updateListing = useUpdateListing(id ?? "")

  const errorMessage =
    updateListing.error instanceof ApiError
      ? updateListing.error.message
      : updateListing.error
        ? "Something went wrong. Please try again."
        : null

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 p-4">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!listing) {
    return <p className="p-4 text-muted-foreground">Listing not found.</p>
  }

  if (listing.sellerId !== user?.id) {
    return (
      <p className="p-4 text-muted-foreground">
        You can only edit your own listings.
      </p>
    )
  }

  return (
    <div className="mx-auto max-w-2xl p-4">
      <h1 className="mb-6 text-xl font-semibold">Edit listing</h1>
      <ListingForm
        submitLabel="Save changes"
        isSubmitting={updateListing.isPending}
        errorMessage={errorMessage}
        defaultValues={{
          title: listing.title,
          description: listing.description,
          propertyType: listing.propertyType,
          price: listing.price,
          commissionPercent: listing.commissionPercent,
          line1: listing.address.line1,
          city: listing.address.city,
          state: listing.address.state,
          zipCode: listing.address.zipCode,
          bedrooms: listing.bedrooms ?? undefined,
          bathrooms: listing.bathrooms ?? undefined,
          areaSqft: listing.areaSqft ?? undefined,
        }}
        defaultImageUrls={listing.imageUrls}
        onSubmit={(payload) => {
          updateListing.mutate(payload, {
            onSuccess: () => {
              toast.success("Listing updated.")
              navigate(`/listings/${id}`, { replace: true })
            },
          })
        }}
      />
    </div>
  )
}
