import type { Role, UserDto } from "@/features/auth/types/auth.types"

interface StoredUser extends UserDto {
  password: string
}

const USERS_KEY = "rr_estate_mock_users"
const TOKENS_KEY = "rr_estate_mock_tokens"

function readUsers(): StoredUser[] {
  const raw = localStorage.getItem(USERS_KEY)
  if (!raw) return seedUsers()
  return JSON.parse(raw) as StoredUser[]
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function readTokens(): Record<string, string> {
  const raw = localStorage.getItem(TOKENS_KEY)
  return raw ? (JSON.parse(raw) as Record<string, string>) : {}
}

function writeTokens(tokens: Record<string, string>) {
  localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens))
}

function seedUsers(): StoredUser[] {
  const seed: StoredUser[] = [
    {
      id: "demo-user-1",
      fullName: "Demo User",
      email: "demo@rrestate.test",
      password: "password123",
      roles: ["BUYER", "SELLER", "PARTNER"],
      isVerified: true,
      createdAt: new Date().toISOString(),
    },
  ]
  writeUsers(seed)
  return seed
}

function toPublicUser(user: StoredUser): UserDto {
  const { password: _password, ...publicUser } = user
  return publicUser
}

function generateId(): string {
  return crypto.randomUUID()
}

function generateToken(userId: string): string {
  return `mock.${userId}.${crypto.randomUUID()}`
}

export const mockDb = {
  findByEmail(email: string): StoredUser | undefined {
    return readUsers().find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    )
  },

  createUser(input: {
    fullName: string
    email: string
    password: string
    roles: Role[]
  }): UserDto {
    const users = readUsers()
    const newUser: StoredUser = {
      id: generateId(),
      fullName: input.fullName,
      email: input.email,
      password: input.password,
      roles: input.roles,
      isVerified: false,
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    writeUsers(users)
    return toPublicUser(newUser)
  },

  issueToken(userId: string): string {
    const tokens = readTokens()
    const token = generateToken(userId)
    tokens[token] = userId
    writeTokens(tokens)
    return token
  },

  revokeToken(token: string): void {
    const tokens = readTokens()
    delete tokens[token]
    writeTokens(tokens)
  },

  userFromToken(token: string): UserDto | undefined {
    const tokens = readTokens()
    const userId = tokens[token]
    if (!userId) return undefined
    const user = readUsers().find((u) => u.id === userId)
    return user ? toPublicUser(user) : undefined
  },

  verifyPassword(email: string, password: string): UserDto | undefined {
    const user = this.findByEmail(email)
    if (!user || user.password !== password) return undefined
    return toPublicUser(user)
  },

  findById(id: string): UserDto | undefined {
    const user = readUsers().find((u) => u.id === id)
    return user ? toPublicUser(user) : undefined
  },

  updateUser(
    id: string,
    patch: Partial<Pick<UserDto, "roles" | "isVerified">>,
  ): UserDto | undefined {
    const users = readUsers()
    const index = users.findIndex((u) => u.id === id)
    if (index === -1) return undefined

    users[index] = { ...users[index], ...patch }
    writeUsers(users)
    return toPublicUser(users[index])
  },
}
