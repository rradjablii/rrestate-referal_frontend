import { Link, useParams } from "react-router-dom"
import { BedDouble, Bath, Ruler, MapPin, Pencil } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { CommissionBadge } from "@/features/listings/components/CommissionBadge"
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge"
import { ListingGallery } from "@/features/listings/components/ListingGallery"
import { useListing } from "@/features/listings/hooks/use-listing"
import { useAuthStore } from "@/features/auth/store/auth-store"
import { PromoteListingButton } from "@/features/referrals/components/PromoteListingButton"

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price)
}

export function ListingDetailPage() {
  const { id } = useParams<{ id: string }>()
  const user = useAuthStore((s) => s.user)
  const { data: listing, isLoading } = useListing(id)

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 p-4">
        <Skeleton className="aspect-video w-full" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-24 w-full" />
      </div>
    )
  }

  if (!listing) {
    return <p className="p-4 text-muted-foreground">Listing not found.</p>
  }

  const isOwner = listing.sellerId === user?.id

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4">
      <ListingGallery imageUrls={listing.imageUrls} title={listing.title} />

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <h1 className="text-xl font-semibold">{listing.title}</h1>
            <ListingStatusBadge status={listing.status} />
          </div>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" />
            {listing.address.line1}, {listing.address.city},{" "}
            {listing.address.state} {listing.address.zipCode}
          </p>
        </div>
        {isOwner && (
          <Button asChild variant="outline" size="sm">
            <Link to={`/listings/${listing.id}/edit`}>
              <Pencil />
              Edit
            </Link>
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <p className="text-2xl font-semibold">{formatPrice(listing.price)}</p>
        <CommissionBadge commissionPercent={listing.commissionPercent} />
      </div>

      <PromoteListingButton listing={listing} />

      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        {listing.bedrooms !== null && (
          <span className="flex items-center gap-1.5">
            <BedDouble className="size-4" />
            {listing.bedrooms} bed
          </span>
        )}
        {listing.bathrooms !== null && (
          <span className="flex items-center gap-1.5">
            <Bath className="size-4" />
            {listing.bathrooms} bath
          </span>
        )}
        {listing.areaSqft !== null && (
          <span className="flex items-center gap-1.5">
            <Ruler className="size-4" />
            {listing.areaSqft.toLocaleString()} sqft
          </span>
        )}
      </div>

      <Separator />

      <div>
        <h2 className="mb-2 font-medium">About this property</h2>
        <p className="text-sm whitespace-pre-line text-muted-foreground">
          {listing.description}
        </p>
      </div>

      <Separator />

      <p className="text-sm text-muted-foreground">
        Listed by {listing.sellerName}
      </p>
    </div>
  )
}
