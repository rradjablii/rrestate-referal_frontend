import { sleep } from "@/shared/lib/sleep"
import { ApiError } from "@/shared/api/api-error"
import { mockDb } from "@/features/auth/api/mock-db"
import { mockListingsDb } from "@/features/listings/api/mock-listings-db"
import type {
  CreateListingRequestDto,
  ListListingsQuery,
  ListListingsResponseDto,
  ListingDto,
  UpdateListingRequestDto,
} from "@/features/listings/types/listing.types"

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
export const listingsApi = {
  async create(
    accessToken: string,
    payload: CreateListingRequestDto,
  ): Promise<ListingDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    if (!user.roles.includes("SELLER")) {
      throw new ApiError(
        403,
        "FORBIDDEN",
        "Only sellers can create listings.",
      )
    }

    if (payload.commissionPercent <= 0 || payload.commissionPercent > 100) {
      throw new ApiError(
        422,
        "VALIDATION_ERROR",
        "Commission must be between 0 and 100 percent.",
      )
    }

    try {
      return mockListingsDb.create(payload, user.id, user.fullName)
    } catch (error) {
      throw new ApiError(
        507,
        "STORAGE_FULL",
        error instanceof Error ? error.message : "Couldn't save the listing.",
      )
    }
  },

  async list(
    accessToken: string,
    query: ListListingsQuery,
  ): Promise<ListListingsResponseDto> {
    await sleep(MOCK_LATENCY_MS)
    requireUser(accessToken)

    const page = query.page ?? 1
    const pageSize = query.pageSize ?? 12

    let items = mockListingsDb.list()

    if (query.sellerId) {
      items = items.filter((l) => l.sellerId === query.sellerId)
    } else {
      items = items.filter((l) => l.status !== "ARCHIVED")
    }

    if (query.status) {
      items = items.filter((l) => l.status === query.status)
    }

    if (query.propertyType) {
      items = items.filter((l) => l.propertyType === query.propertyType)
    }

    if (query.minCommission) {
      items = items.filter((l) => l.commissionPercent >= query.minCommission!)
    }

    if (query.search) {
      const term = query.search.toLowerCase()
      items = items.filter(
        (l) =>
          l.title.toLowerCase().includes(term) ||
          l.address.city.toLowerCase().includes(term) ||
          l.address.state.toLowerCase().includes(term),
      )
    }

    const total = items.length
    const start = (page - 1) * pageSize
    const paged = items.slice(start, start + pageSize)

    return { items: paged, page, pageSize, total }
  },

  async getById(accessToken: string, id: string): Promise<ListingDto> {
    await sleep(MOCK_LATENCY_MS)
    requireUser(accessToken)

    const listing = mockListingsDb.findById(id)
    if (!listing) {
      throw new ApiError(404, "NOT_FOUND", "Listing not found.")
    }
    return listing
  },

  async update(
    accessToken: string,
    id: string,
    patch: UpdateListingRequestDto,
  ): Promise<ListingDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const existing = mockListingsDb.findById(id)
    if (!existing) {
      throw new ApiError(404, "NOT_FOUND", "Listing not found.")
    }
    if (existing.sellerId !== user.id) {
      throw new ApiError(
        403,
        "FORBIDDEN",
        "You can only edit your own listings.",
      )
    }

    try {
      const updated = mockListingsDb.update(id, patch)
      if (!updated) {
        throw new ApiError(404, "NOT_FOUND", "Listing not found.")
      }
      return updated
    } catch (error) {
      if (error instanceof ApiError) throw error
      throw new ApiError(
        507,
        "STORAGE_FULL",
        error instanceof Error ? error.message : "Couldn't save the listing.",
      )
    }
  },

  async remove(accessToken: string, id: string): Promise<void> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    const existing = mockListingsDb.findById(id)
    if (!existing) {
      throw new ApiError(404, "NOT_FOUND", "Listing not found.")
    }
    if (existing.sellerId !== user.id) {
      throw new ApiError(
        403,
        "FORBIDDEN",
        "You can only delete your own listings.",
      )
    }

    mockListingsDb.remove(id)
  },
}
