export interface PartnerEarningsSummary {
  activeCount: number
  pendingCount: number
  pendingValue: number
  totalEarned: number
}

export interface SellerEarningsSummary {
  activeReferralsCount: number
  pendingConfirmationCount: number
  totalPaidOut: number
}

export interface EarningsSummaryDto {
  partner: PartnerEarningsSummary | null
  seller: SellerEarningsSummary | null
}
