import { useState } from "react"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { roleOptions } from "@/features/auth/schemas/auth.schemas"
import { useUpdateRoles } from "@/features/account/hooks/use-update-roles"
import { ApiError } from "@/shared/api/api-error"
import type { Role, UserDto } from "@/features/auth/types/auth.types"

export function RolesCard({ user }: { user: UserDto }) {
  const [selected, setSelected] = useState<Role[]>(user.roles)
  const updateRoles = useUpdateRoles()

  const isDirty =
    selected.length !== user.roles.length ||
    selected.some((r) => !user.roles.includes(r))

  const errorMessage =
    updateRoles.error instanceof ApiError
      ? updateRoles.error.message
      : updateRoles.error
        ? "Something went wrong. Please try again."
        : null

  function toggleRole(role: Role, checked: boolean) {
    setSelected((prev) =>
      checked ? [...prev, role] : prev.filter((r) => r !== role),
    )
  }

  function handleSave() {
    updateRoles.mutate(selected, {
      onSuccess: () => toast.success("Roles updated."),
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Roles</CardTitle>
        <CardDescription>
          Choose every role that applies — you can list properties, promote
          listings, or both.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {errorMessage && (
          <Alert variant="destructive">
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}
        <div className="flex flex-col gap-3">
          {roleOptions.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 text-sm font-normal"
            >
              <Checkbox
                checked={selected.includes(option.value)}
                onCheckedChange={(checked) =>
                  toggleRole(option.value, checked === true)
                }
              />
              {option.label}
            </label>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleSave}
          disabled={!isDirty || selected.length === 0 || updateRoles.isPending}
        >
          {updateRoles.isPending ? "Saving…" : "Save roles"}
        </Button>
      </CardFooter>
    </Card>
  )
}
