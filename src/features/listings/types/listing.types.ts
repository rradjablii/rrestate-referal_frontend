export type PropertyType =
  | "HOUSE"
  | "APARTMENT"
  | "CONDO"
  | "TOWNHOUSE"
  | "LAND"
  | "COMMERCIAL"

export type ListingStatus = "ACTIVE" | "PENDING" | "SOLD" | "ARCHIVED"

export interface Address {
  line1: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface ListingDto {
  id: string
  sellerId: string
  sellerName: string
  title: string
  description: string
  propertyType: PropertyType
  status: ListingStatus
  price: number
  commissionPercent: number
  address: Address
  bedrooms: number | null
  bathrooms: number | null
  areaSqft: number | null
  imageUrls: string[]
  createdAt: string
  updatedAt: string
}

export interface CreateListingRequestDto {
  title: string
  description: string
  propertyType: PropertyType
  price: number
  commissionPercent: number
  address: Address
  bedrooms: number | null
  bathrooms: number | null
  areaSqft: number | null
  imageUrls: string[]
}

export type UpdateListingRequestDto = Partial<CreateListingRequestDto> & {
  status?: ListingStatus
}

export interface ListListingsQuery {
  page?: number
  pageSize?: number
  search?: string
  propertyType?: PropertyType
  minCommission?: number
  sellerId?: string
  status?: ListingStatus
}

export interface ListListingsResponseDto {
  items: ListingDto[]
  page: number
  pageSize: number
  total: number
}
