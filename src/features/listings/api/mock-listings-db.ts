import type {
  Address,
  CreateListingRequestDto,
  ListingDto,
  ListingStatus,
  UpdateListingRequestDto,
} from "@/features/listings/types/listing.types"

const LISTINGS_KEY = "rr_estate_mock_listings"

function readListings(): ListingDto[] {
  const raw = localStorage.getItem(LISTINGS_KEY)
  if (!raw) return seedListings()
  return JSON.parse(raw) as ListingDto[]
}

function writeListings(listings: ListingDto[]) {
  try {
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings))
  } catch {
    throw new Error(
      "Local storage is full. Try removing a few photos and saving again.",
    )
  }
}

function address(
  line1: string,
  city: string,
  state: string,
  zipCode: string,
): Address {
  return { line1, city, state, zipCode, country: "USA" }
}

function seedListings(): ListingDto[] {
  const now = new Date().toISOString()
  const sellerId = "demo-user-1"
  const sellerName = "Demo User"

  const seed: ListingDto[] = [
    {
      id: crypto.randomUUID(),
      sellerId,
      sellerName,
      title: "Sunlit 3BR Craftsman near downtown",
      description:
        "Beautifully restored craftsman with original hardwood floors, updated kitchen, and a large fenced backyard.",
      propertyType: "HOUSE",
      status: "ACTIVE",
      price: 585000,
      commissionPercent: 2.5,
      address: address("142 Maple St", "Austin", "TX", "78701"),
      bedrooms: 3,
      bathrooms: 2,
      areaSqft: 1850,
      imageUrls: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      sellerId,
      sellerName,
      title: "Modern downtown condo with skyline views",
      description:
        "Floor-to-ceiling windows, in-unit laundry, and a rooftop pool. Walk to everything.",
      propertyType: "CONDO",
      status: "ACTIVE",
      price: 410000,
      commissionPercent: 3,
      address: address("900 Congress Ave #1204", "Austin", "TX", "78701"),
      bedrooms: 2,
      bathrooms: 2,
      areaSqft: 1100,
      imageUrls: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      sellerId,
      sellerName,
      title: "Spacious family townhouse with 2-car garage",
      description:
        "Open-concept living, chef's kitchen with island, and a finished basement.",
      propertyType: "TOWNHOUSE",
      status: "ACTIVE",
      price: 470000,
      commissionPercent: 2,
      address: address("58 Birchwood Ln", "Round Rock", "TX", "78664"),
      bedrooms: 4,
      bathrooms: 3,
      areaSqft: 2400,
      imageUrls: [],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: crypto.randomUUID(),
      sellerId,
      sellerName,
      title: "Buildable 2-acre lot with utilities at road",
      description:
        "Cleared and level, ready for your custom build. Zoned residential.",
      propertyType: "LAND",
      status: "PENDING",
      price: 145000,
      commissionPercent: 4,
      address: address("Rural Route 12", "Dripping Springs", "TX", "78620"),
      bedrooms: null,
      bathrooms: null,
      areaSqft: 87120,
      imageUrls: [],
      createdAt: now,
      updatedAt: now,
    },
  ]

  writeListings(seed)
  return seed
}

function generateId(): string {
  return crypto.randomUUID()
}

export const mockListingsDb = {
  list(): ListingDto[] {
    return readListings()
  },

  findById(id: string): ListingDto | undefined {
    return readListings().find((l) => l.id === id)
  },

  create(
    input: CreateListingRequestDto,
    sellerId: string,
    sellerName: string,
  ): ListingDto {
    const listings = readListings()
    const now = new Date().toISOString()
    const newListing: ListingDto = {
      ...input,
      id: generateId(),
      sellerId,
      sellerName,
      status: "ACTIVE" as ListingStatus,
      createdAt: now,
      updatedAt: now,
    }
    listings.unshift(newListing)
    writeListings(listings)
    return newListing
  },

  update(id: string, patch: UpdateListingRequestDto): ListingDto | undefined {
    const listings = readListings()
    const index = listings.findIndex((l) => l.id === id)
    if (index === -1) return undefined

    const updated: ListingDto = {
      ...listings[index],
      ...patch,
      address: patch.address
        ? { ...listings[index].address, ...patch.address }
        : listings[index].address,
      updatedAt: new Date().toISOString(),
    }
    listings[index] = updated
    writeListings(listings)
    return updated
  },

  remove(id: string): boolean {
    const listings = readListings()
    const next = listings.filter((l) => l.id !== id)
    const removed = next.length !== listings.length
    writeListings(next)
    return removed
  },
}
