import { z } from "zod"

export const buyerLeadSchema = z.object({
  buyerName: z.string().trim().min(2, "Enter the buyer's name."),
  buyerEmail: z.email("Enter a valid email address."),
  buyerPhone: z.string().trim().optional(),
})

export type BuyerLeadFormValues = z.infer<typeof buyerLeadSchema>
