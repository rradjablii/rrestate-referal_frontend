import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ListingCard } from "@/features/listings/components/ListingCard"
import {
  ListingFilters,
  type ListingFiltersValue,
} from "@/features/listings/components/ListingFilters"
import { useListings } from "@/features/listings/hooks/use-listings"
import { useAuthStore } from "@/features/auth/store/auth-store"

const DEFAULT_FILTERS: ListingFiltersValue = {
  search: "",
  propertyType: "ALL",
  minCommission: "",
}

export function ListingsPage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const user = useAuthStore((s) => s.user)

  const { data, isLoading } = useListings({
    search: filters.search || undefined,
    propertyType:
      filters.propertyType === "ALL" ? undefined : filters.propertyType,
    minCommission: filters.minCommission
      ? Number(filters.minCommission)
      : undefined,
  })

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Browse listings</h1>
          <p className="text-sm text-muted-foreground">
            Find a property to promote and earn commission on.
          </p>
        </div>
        {user?.roles.includes("SELLER") && (
          <Button asChild>
            <Link to="/listings/new">
              <Plus />
              New listing
            </Link>
          </Button>
        )}
      </div>

      <ListingFilters value={filters} onChange={setFilters} />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-72 w-full" />
          ))}
        </div>
      ) : data && data.items.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((listing, index) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(index, 6) * 0.04 }}
            >
              <ListingCard listing={listing} />
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No listings match your filters.
        </p>
      )}
    </div>
  )
}
