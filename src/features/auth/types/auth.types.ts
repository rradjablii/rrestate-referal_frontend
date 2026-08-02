export { ApiError } from "@/shared/api/api-error"

export type Role = "BUYER" | "SELLER" | "PARTNER"

export interface UserDto {
  id: string
  fullName: string
  email: string
  roles: Role[]
  isVerified: boolean
  createdAt: string
}

export interface RegisterRequestDto {
  fullName: string
  email: string
  password: string
  roles: Role[]
}

export interface LoginRequestDto {
  email: string
  password: string
}

export interface AuthResponseDto {
  user: UserDto
  accessToken: string
}

export interface MeResponseDto {
  user: UserDto
}

export type AuthApiErrorCode =
  | "VALIDATION_ERROR"
  | "EMAIL_ALREADY_EXISTS"
  | "INVALID_CREDENTIALS"
  | "UNAUTHORIZED"
