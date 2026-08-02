import { sleep } from "@/shared/lib/sleep"
import { ApiError } from "@/shared/api/api-error"
import { mockDb } from "@/features/auth/api/mock-db"
import { mockListingsDb } from "@/features/listings/api/mock-listings-db"
import { mockReferralsDb } from "@/features/referrals/api/mock-referrals-db"
import { mockNotificationsDb } from "@/features/notifications/api/mock-notifications-db"
import type {
  CreateReferralRequestDto,
  ListReferralsQuery,
  ListReferralsResponseDto,
  ReferralDto,
  SubmitBuyerRequestDto,
  UpdateReferralStatusRequestDto,
} from "@/features/referrals/types/referral.types"

const MOCK_LATENCY_MS = 400

function requireUser(accessToken: string) {
  const user = mockDb.userFromToken(accessToken)
  if (!user) {
    throw new ApiError(401, "UNAUTHORIZED", "Session expired.")
  }
  return user
}

// Mock implementation today; swap the bodies below for `apiClient` calls
// against the real Spring Boot endpoints without changing call sites.
export const referralsApi = {
  async create(
    accessToken: string,
    payload: CreateReferralRequestDto,
  ): Promise<ReferralDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    if (!user.roles.includes("PARTNER") || !user.isVerified) {
      throw new ApiError(
        403,
        "FORBIDDEN",
        "Only verified partners can promote listings.",
      )
    }

    const listing = mockListingsDb.findById(payload.listingId)
    if (!listing) {
      throw new ApiError(404, "LISTING_NOT_FOUND", "Listing not found.")
    }

    if (listing.sellerId === user.id) {
      throw new ApiError(
        403,
        "FORBIDDEN",
        "You can't promote your own listing.",
      )
    }

    const existing = mockReferralsDb.findActiveByListingAndPartner(
      payload.listingId,
      user.id,
    )
    if (existing) {
      throw new ApiError(
        409,
        "ALREADY_PROMOTING",
        "You're already promoting this listing.",
      )
    }

    return mockReferralsDb.create({
      listingId: listing.id,
      listingTitle: listing.title,
      listingPrice: listing.price,
      commissionPercent: listing.commissionPercent,
      sellerId: listing.sellerId,
      sellerName: listing.sellerName,
      partnerId: user.id,
      partnerName: user.fullName,
    })
  },

  async list(
    accessToken: string,
    query: ListReferralsQuery,
  ): Promise<ListReferralsResponseDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const page = query.page ?? 1
    const pageSize = query.pageSize ?? 20

    let items = mockReferralsDb.list()
    items =
      query.view === "mine"
        ? items.filter((r) => r.partnerId === user.id)
        : items.filter((r) => r.sellerId === user.id)

    if (query.status) {
      items = items.filter((r) => r.status === query.status)
    }

    const total = items.length
    const start = (page - 1) * pageSize
    const paged = items.slice(start, start + pageSize)

    return { items: paged, page, pageSize, total }
  },

  async submitBuyer(
    accessToken: string,
    id: string,
    payload: SubmitBuyerRequestDto,
  ): Promise<ReferralDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const referral = mockReferralsDb.findById(id)
    if (!referral) {
      throw new ApiError(404, "NOT_FOUND", "Referral not found.")
    }
    if (referral.partnerId !== user.id) {
      throw new ApiError(403, "FORBIDDEN", "This isn't your referral.")
    }
    if (referral.status !== "ACTIVE") {
      throw new ApiError(
        409,
        "INVALID_STATUS",
        "A buyer has already been submitted for this referral.",
      )
    }

    const updated = mockReferralsDb.update(id, {
      status: "BUYER_SUBMITTED",
      buyerName: payload.buyerName,
      buyerEmail: payload.buyerEmail,
      buyerPhone: payload.buyerPhone ?? null,
    })

    mockNotificationsDb.create({
      userId: referral.sellerId,
      type: "BUYER_SUBMITTED",
      message: `${referral.partnerName} submitted a buyer for "${referral.listingTitle}".`,
      link: "/referrals/incoming",
    })

    return updated!
  },

  async updateStatus(
    accessToken: string,
    id: string,
    payload: UpdateReferralStatusRequestDto,
  ): Promise<ReferralDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const referral = mockReferralsDb.findById(id)
    if (!referral) {
      throw new ApiError(404, "NOT_FOUND", "Referral not found.")
    }
    if (referral.sellerId !== user.id) {
      throw new ApiError(403, "FORBIDDEN", "This isn't your listing.")
    }
    if (referral.status !== "BUYER_SUBMITTED") {
      throw new ApiError(
        409,
        "INVALID_STATUS",
        "This referral doesn't have a buyer awaiting confirmation.",
      )
    }

    const commissionAmount =
      payload.status === "SALE_CONFIRMED"
        ? Math.round(
            referral.listingPrice * (referral.commissionPercent / 100) * 100,
          ) / 100
        : null

    const updated = mockReferralsDb.update(id, {
      status: payload.status,
      commissionAmount,
    })

    if (payload.status === "SALE_CONFIRMED") {
      mockListingsDb.update(referral.listingId, { status: "SOLD" })
    }

    mockNotificationsDb.create({
      userId: referral.partnerId,
      type: payload.status === "SALE_CONFIRMED" ? "SALE_CONFIRMED" : "REFERRAL_DECLINED",
      message:
        payload.status === "SALE_CONFIRMED"
          ? `${referral.sellerName} confirmed the sale on "${referral.listingTitle}" — you earned ${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(commissionAmount ?? 0)}.`
          : `${referral.sellerName} declined your referral for "${referral.listingTitle}".`,
      link: "/referrals/mine",
    })

    return updated!
  },

  async cancel(accessToken: string, id: string): Promise<void> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const referral = mockReferralsDb.findById(id)
    if (!referral) {
      throw new ApiError(404, "NOT_FOUND", "Referral not found.")
    }
    if (referral.partnerId !== user.id) {
      throw new ApiError(403, "FORBIDDEN", "This isn't your referral.")
    }
    if (referral.status !== "ACTIVE") {
      throw new ApiError(
        409,
        "INVALID_STATUS",
        "Only an active promotion can be cancelled.",
      )
    }

    mockReferralsDb.update(id, { status: "CANCELLED" })
  },
}
