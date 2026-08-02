import { useState } from "react"
import { BadgeCheck, ShieldAlert } from "lucide-react"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSendVerification } from "@/features/account/hooks/use-send-verification"
import { useConfirmVerification } from "@/features/account/hooks/use-confirm-verification"
import type { UserDto } from "@/features/auth/types/auth.types"

export function VerificationCard({ user }: { user: UserDto }) {
  const [emailSent, setEmailSent] = useState(false)
  const sendVerification = useSendVerification()
  const confirmVerification = useConfirmVerification()

  if (user.isVerified) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Verification</CardTitle>
          <CardDescription>
            Verified accounts can promote listings and are trusted by other
            members.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Badge className="gap-1">
            <BadgeCheck className="size-3" />
            Verified
          </Badge>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verification</CardTitle>
        <CardDescription>
          Verify your account to unlock promoting listings as a partner.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <ShieldAlert className="size-4" />
          Not verified yet
        </p>
        {emailSent && (
          <p className="mt-2 text-sm text-muted-foreground">
            Verification email sent to {user.email}. Since this is a demo
            with no email delivery, confirm below as if you'd clicked the
            link.
          </p>
        )}
      </CardContent>
      <CardFooter className="gap-2">
        {!emailSent ? (
          <Button
            variant="outline"
            disabled={sendVerification.isPending}
            onClick={() => {
              sendVerification.mutate(undefined, {
                onSuccess: () => {
                  setEmailSent(true)
                  toast.success("Verification email sent.")
                },
              })
            }}
          >
            {sendVerification.isPending ? "Sending…" : "Send verification email"}
          </Button>
        ) : (
          <Button
            disabled={confirmVerification.isPending}
            onClick={() => {
              confirmVerification.mutate(undefined, {
                onSuccess: () => toast.success("Account verified!"),
              })
            }}
          >
            {confirmVerification.isPending
              ? "Confirming…"
              : "I clicked the link (demo)"}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
