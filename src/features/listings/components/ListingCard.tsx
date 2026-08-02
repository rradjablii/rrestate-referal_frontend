import { Link } from "react-router-dom"
import { BedDouble, Bath, Ruler, MapPin, Building2 } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { CommissionBadge } from "@/features/listings/components/CommissionBadge"
import { ListingStatusBadge } from "@/features/listings/components/ListingStatusBadge"
import type { ListingDto } from "@/features/listings/types/listing.types"

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price)
}

export function ListingCard({ listing }: { listing: ListingDto }) {
  return (
    <Link to={`/listings/${listing.id}`}>
      <Card className="h-full overflow-hidden transition-shadow hover:shadow-md">
        <div className="flex aspect-video items-center justify-center bg-muted">
          {listing.imageUrls[0] ? (
            <img
              src={listing.imageUrls[0]}
              alt={listing.title}
              className="size-full object-cover"
            />
          ) : (
            <Building2 className="size-10 text-muted-foreground" />
          )}
        </div>
        <CardContent className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 font-medium">{listing.title}</h3>
            <ListingStatusBadge status={listing.status} />
          </div>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" />
            {listing.address.city}, {listing.address.state}
          </p>
          <p className="text-lg font-semibold">{formatPrice(listing.price)}</p>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            {listing.bedrooms !== null && (
              <span className="flex items-center gap-1">
                <BedDouble className="size-3.5" />
                {listing.bedrooms}
              </span>
            )}
            {listing.bathrooms !== null && (
              <span className="flex items-center gap-1">
                <Bath className="size-3.5" />
                {listing.bathrooms}
              </span>
            )}
            {listing.areaSqft !== null && (
              <span className="flex items-center gap-1">
                <Ruler className="size-3.5" />
                {listing.areaSqft.toLocaleString()} sqft
              </span>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <CommissionBadge commissionPercent={listing.commissionPercent} />
        </CardFooter>
      </Card>
    </Link>
  )
}
