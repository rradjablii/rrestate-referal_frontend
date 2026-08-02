import { z } from "zod"

export const propertyTypeOptions = [
  { value: "HOUSE", label: "House" },
  { value: "APARTMENT", label: "Apartment" },
  { value: "CONDO", label: "Condo" },
  { value: "TOWNHOUSE", label: "Townhouse" },
  { value: "LAND", label: "Land" },
  { value: "COMMERCIAL", label: "Commercial" },
] as const

export const listingFormSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters."),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters."),
  propertyType: z.enum([
    "HOUSE",
    "APARTMENT",
    "CONDO",
    "TOWNHOUSE",
    "LAND",
    "COMMERCIAL",
  ]),
  price: z.number().positive("Price must be greater than 0."),
  commissionPercent: z
    .number()
    .positive("Commission must be greater than 0.")
    .max(100, "Commission can't exceed 100%."),
  line1: z.string().trim().min(3, "Street address is required."),
  city: z.string().trim().min(2, "City is required."),
  state: z.string().trim().min(2, "State is required."),
  zipCode: z.string().trim().min(3, "ZIP / postal code is required."),
  bedrooms: z.number().int().min(0).optional(),
  bathrooms: z.number().min(0).optional(),
  areaSqft: z.number().positive().optional(),
})

export type ListingFormValues = z.infer<typeof listingFormSchema>
