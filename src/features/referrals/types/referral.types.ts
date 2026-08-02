export type ReferralStatus =
  | "ACTIVE"
  | "BUYER_SUBMITTED"
  | "SALE_CONFIRMED"
  | "DECLINED"
  | "CANCELLED"

export interface ReferralDto {
  id: string
  listingId: string
  listingTitle: string
  listingPrice: number
  commissionPercent: number
  commissionAmount: number | null
  sellerId: string
  sellerName: string
  partnerId: string
  partnerName: string
  status: ReferralStatus
  buyerName: string | null
  buyerEmail: string | null
  buyerPhone: string | null
  createdAt: string
  updatedAt: string
}

export interface CreateReferralRequestDto {
  listingId: string
}

export interface SubmitBuyerRequestDto {
  buyerName: string
  buyerEmail: string
  buyerPhone?: string
}

export interface UpdateReferralStatusRequestDto {
  status: "SALE_CONFIRMED" | "DECLINED"
}

export interface ListReferralsQuery {
  view: "mine" | "incoming"
  status?: ReferralStatus
  page?: number
  pageSize?: number
}

export interface ListReferralsResponseDto {
  items: ReferralDto[]
  page: number
  pageSize: number
  total: number
}
