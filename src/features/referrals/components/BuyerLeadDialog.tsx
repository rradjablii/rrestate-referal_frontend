import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  buyerLeadSchema,
  type BuyerLeadFormValues,
} from "@/features/referrals/schemas/referral.schemas"
import { useSubmitBuyer } from "@/features/referrals/hooks/use-submit-buyer"
import { ApiError } from "@/shared/api/api-error"

export function BuyerLeadDialog({
  referralId,
  listingTitle,
}: {
  referralId: string
  listingTitle: string
}) {
  const [open, setOpen] = useState(false)
  const submitBuyer = useSubmitBuyer(referralId)

  const form = useForm<BuyerLeadFormValues>({
    resolver: zodResolver(buyerLeadSchema),
    defaultValues: { buyerName: "", buyerEmail: "", buyerPhone: "" },
  })

  const errorMessage =
    submitBuyer.error instanceof ApiError
      ? submitBuyer.error.message
      : submitBuyer.error
        ? "Something went wrong. Please try again."
        : null

  function handleSubmit(values: BuyerLeadFormValues) {
    submitBuyer.mutate(values, {
      onSuccess: () => {
        toast.success("Buyer submitted to the seller.")
        setOpen(false)
        form.reset()
      },
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">Submit a buyer</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Submit a buyer</DialogTitle>
          <DialogDescription>
            Tell the seller who you're bringing to "{listingTitle}".
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            {errorMessage && (
              <Alert variant="destructive">
                <AlertDescription>{errorMessage}</AlertDescription>
              </Alert>
            )}

            <FormField
              control={form.control}
              name="buyerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Buyer name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="buyerEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Buyer email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="buyerPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Buyer phone (optional)</FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="submit" disabled={submitBuyer.isPending}>
                {submitBuyer.isPending ? "Submitting…" : "Submit buyer"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
