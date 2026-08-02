import { Link } from "react-router-dom"
import { Search, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuthStore } from "@/features/auth/store/auth-store"
import { RoleBadge } from "@/features/auth/components/RoleBadge"
import { useEarningsSummary } from "@/features/earnings/hooks/use-earnings-summary"
import { PartnerEarningsCards } from "@/features/earnings/components/PartnerEarningsCards"
import { SellerEarningsCards } from "@/features/earnings/components/SellerEarningsCards"

export function DashboardPage() {
  const user = useAuthStore((s) => s.user)
  const { data: earnings, isLoading: earningsLoading } = useEarningsSummary()

  if (!user) return null

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4">
      <div>
        <h1 className="text-xl font-semibold">Welcome, {user.fullName}</h1>
        <div className="mt-2 flex flex-wrap gap-1">
          {user.roles.map((role) => (
            <RoleBadge key={role} role={role} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link to="/listings">
              <Search />
              Browse listings
            </Link>
          </Button>
          {user.roles.includes("SELLER") && (
            <Button asChild>
              <Link to="/listings/new">
                <Plus />
                Create a listing
              </Link>
            </Button>
          )}
        </div>
      </div>

      {earningsLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : (
        <>
          {earnings?.partner && (
            <PartnerEarningsCards summary={earnings.partner} />
          )}
          {earnings?.seller && (
            <SellerEarningsCards summary={earnings.seller} />
          )}
          {(earnings?.partner || earnings?.seller) && (
            <Link
              to="/earnings"
              className="text-sm text-muted-foreground underline underline-offset-4"
            >
              View full earnings breakdown
            </Link>
          )}
        </>
      )}
    </div>
  )
}
