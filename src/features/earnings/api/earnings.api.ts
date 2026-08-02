import { sleep } from "@/shared/lib/sleep"
import { ApiError } from "@/shared/api/api-error"
import { mockDb } from "@/features/auth/api/mock-db"
import { mockReferralsDb } from "@/features/referrals/api/mock-referrals-db"
import type { EarningsSummaryDto } from "@/features/earnings/types/earnings.types"

const MOCK_LATENCY_MS = 300

function requireUser(accessToken: string) {
  const user = mockDb.userFromToken(accessToken)
  if (!user) {
    throw new ApiError(401, "UNAUTHORIZED", "Session expired.")
  }
  return user
}

// Mock implementation today; swap the body below for an `apiClient` call
// against the real Spring Boot endpoint without changing call sites.
export const earningsApi = {
  async summary(accessToken: string): Promise<EarningsSummaryDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const referrals = mockReferralsDb.list()

    const partner = user.roles.includes("PARTNER")
      ? (() => {
          const mine = referrals.filter((r) => r.partnerId === user.id)
          const pending = mine.filter((r) => r.status === "BUYER_SUBMITTED")
          return {
            activeCount: mine.filter((r) => r.status === "ACTIVE").length,
            pendingCount: pending.length,
            pendingValue: pending.reduce(
              (sum, r) => sum + (r.listingPrice * r.commissionPercent) / 100,
              0,
            ),
            totalEarned: mine
              .filter((r) => r.status === "SALE_CONFIRMED")
              .reduce((sum, r) => sum + (r.commissionAmount ?? 0), 0),
          }
        })()
      : null

    const seller = user.roles.includes("SELLER")
      ? (() => {
          const incoming = referrals.filter((r) => r.sellerId === user.id)
          return {
            activeReferralsCount: incoming.filter(
              (r) => r.status === "ACTIVE" || r.status === "BUYER_SUBMITTED",
            ).length,
            pendingConfirmationCount: incoming.filter(
              (r) => r.status === "BUYER_SUBMITTED",
            ).length,
            totalPaidOut: incoming
              .filter((r) => r.status === "SALE_CONFIRMED")
              .reduce((sum, r) => sum + (r.commissionAmount ?? 0), 0),
          }
        })()
      : null

    return { partner, seller }
  },
}
