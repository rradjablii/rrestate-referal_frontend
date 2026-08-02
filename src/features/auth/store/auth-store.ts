import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { UserDto } from "@/features/auth/types/auth.types"

interface AuthState {
  user: UserDto | null
  accessToken: string | null
  isHydrating: boolean
  setSession: (user: UserDto, accessToken: string) => void
  clearSession: () => void
  setHydrating: (value: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isHydrating: true,
      setSession: (user, accessToken) => set({ user, accessToken }),
      clearSession: () => set({ user: null, accessToken: null }),
      setHydrating: (value) => set({ isHydrating: value }),
    }),
    {
      name: "rr_estate_auth",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
      }),
    },
  ),
)
