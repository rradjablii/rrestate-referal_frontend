import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { RequireRole } from "@/shared/components/RequireRole"
import { ListingForm } from "@/features/listings/components/ListingForm"
import { useCreateListing } from "@/features/listings/hooks/use-create-listing"
import { ApiError } from "@/shared/api/api-error"

export function CreateListingPage() {
  const navigate = useNavigate()
  const createListing = useCreateListing()

  const errorMessage =
    createListing.error instanceof ApiError
      ? createListing.error.message
      : createListing.error
        ? "Something went wrong. Please try again."
        : null

  return (
    <RequireRole role="SELLER">
      <div className="mx-auto max-w-2xl p-4">
        <h1 className="mb-1 text-xl font-semibold">Create a listing</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Set the commission you'll pay when someone brings you a buyer.
        </p>
        <ListingForm
          submitLabel="Publish listing"
          isSubmitting={createListing.isPending}
          errorMessage={errorMessage}
          onSubmit={(payload) => {
            createListing.mutate(payload, {
              onSuccess: (listing) => {
                toast.success("Listing published!")
                navigate(`/listings/${listing.id}`, { replace: true })
              },
            })
          }}
        />
      </div>
    </RequireRole>
  )
}
