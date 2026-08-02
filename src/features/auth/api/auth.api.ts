import { sleep } from "@/shared/lib/sleep"
import { mockDb } from "@/features/auth/api/mock-db"
import {
  ApiError,
  type AuthResponseDto,
  type LoginRequestDto,
  type MeResponseDto,
  type RegisterRequestDto,
} from "@/features/auth/types/auth.types"

const MOCK_LATENCY_MS = 500

// Mock implementation today; swap the bodies below for `apiClient` calls
// against the real Spring Boot endpoints without changing call sites.
export const authApi = {
  async register(payload: RegisterRequestDto): Promise<AuthResponseDto> {
    await sleep(MOCK_LATENCY_MS)

    if (mockDb.findByEmail(payload.email)) {
      throw new ApiError(
        409,
        "EMAIL_ALREADY_EXISTS",
        "An account with this email already exists.",
      )
    }

    const user = mockDb.createUser(payload)
    const accessToken = mockDb.issueToken(user.id)
    return { user, accessToken }
  },

  async login(payload: LoginRequestDto): Promise<AuthResponseDto> {
    await sleep(MOCK_LATENCY_MS)

    const user = mockDb.verifyPassword(payload.email, payload.password)
    if (!user) {
      throw new ApiError(
        401,
        "INVALID_CREDENTIALS",
        "Incorrect email or password.",
      )
    }

    const accessToken = mockDb.issueToken(user.id)
    return { user, accessToken }
  },

  async logout(accessToken: string): Promise<void> {
    await sleep(200)
    mockDb.revokeToken(accessToken)
  },

  async me(accessToken: string): Promise<MeResponseDto> {
    await sleep(300)

    const user = mockDb.userFromToken(accessToken)
    if (!user) {
      throw new ApiError(401, "UNAUTHORIZED", "Session expired.")
    }

    return { user }
  },
}
