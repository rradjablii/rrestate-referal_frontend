import { sleep } from "@/shared/lib/sleep"
import { ApiError } from "@/shared/api/api-error"
import { mockDb } from "@/features/auth/api/mock-db"
import type { Role, UserDto } from "@/features/auth/types/auth.types"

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
export const accountApi = {
  async updateRoles(accessToken: string, roles: Role[]): Promise<UserDto> {
    await sleep(MOCK_LATENCY_MS)
    const user = requireUser(accessToken)

    if (roles.length === 0) {
      throw new ApiError(
        422,
        "VALIDATION_ERROR",
        "Select at least one role.",
      )
    }

    return mockDb.updateUser(user.id, { roles })!
  },

  async sendVerification(accessToken: string): Promise<{ sent: true }> {
    await sleep(500)
    const user = requireUser(accessToken)

    if (user.isVerified) {
      throw new ApiError(409, "ALREADY_VERIFIED", "Your account is already verified.")
    }

    return { sent: true }
  },

  async confirmVerification(accessToken: string): Promise<UserDto> {
    await sleep(400)
    const user = requireUser(accessToken)

    if (user.isVerified) {
      throw new ApiError(409, "ALREADY_VERIFIED", "Your account is already verified.")
    }

    return mockDb.updateUser(user.id, { isVerified: true })!
  },
}
