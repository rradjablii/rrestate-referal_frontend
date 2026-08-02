import type { ReferralDto } from "@/features/referrals/types/referral.types"

const REFERRALS_KEY = "rr_estate_mock_referrals"

function readReferrals(): ReferralDto[] {
  const raw = localStorage.getItem(REFERRALS_KEY)
  return raw ? (JSON.parse(raw) as ReferralDto[]) : []
}

function writeReferrals(referrals: ReferralDto[]) {
  localStorage.setItem(REFERRALS_KEY, JSON.stringify(referrals))
}

function generateId(): string {
  return crypto.randomUUID()
}

export const mockReferralsDb = {
  list(): ReferralDto[] {
    return readReferrals()
  },

  findById(id: string): ReferralDto | undefined {
    return readReferrals().find((r) => r.id === id)
  },

  findActiveByListingAndPartner(
    listingId: string,
    partnerId: string,
  ): ReferralDto | undefined {
    return readReferrals().find(
      (r) =>
        r.listingId === listingId &&
        r.partnerId === partnerId &&
        (r.status === "ACTIVE" || r.status === "BUYER_SUBMITTED"),
    )
  },

  create(input: {
    listingId: string
    listingTitle: string
    listingPrice: number
    commissionPercent: number
    sellerId: string
    sellerName: string
    partnerId: string
    partnerName: string
  }): ReferralDto {
    const referrals = readReferrals()
    const now = new Date().toISOString()
    const referral: ReferralDto = {
      id: generateId(),
      listingId: input.listingId,
      listingTitle: input.listingTitle,
      listingPrice: input.listingPrice,
      commissionPercent: input.commissionPercent,
      commissionAmount: null,
      sellerId: input.sellerId,
      sellerName: input.sellerName,
      partnerId: input.partnerId,
      partnerName: input.partnerName,
      status: "ACTIVE",
      buyerName: null,
      buyerEmail: null,
      buyerPhone: null,
      createdAt: now,
      updatedAt: now,
    }
    referrals.unshift(referral)
    writeReferrals(referrals)
    return referral
  },

  update(
    id: string,
    patch: Partial<
      Pick<
        ReferralDto,
        | "status"
        | "buyerName"
        | "buyerEmail"
        | "buyerPhone"
        | "commissionAmount"
      >
    >,
  ): ReferralDto | undefined {
    const referrals = readReferrals()
    const index = referrals.findIndex((r) => r.id === id)
    if (index === -1) return undefined

    const updated: ReferralDto = {
      ...referrals[index],
      ...patch,
      updatedAt: new Date().toISOString(),
    }
    referrals[index] = updated
    writeReferrals(referrals)
    return updated
  },
}
