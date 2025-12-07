import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  signup: (email: string, password: string, name: string) => boolean
  logout: () => void
}

// Simple in-memory user storage (in production, use a backend)
const users: Array<{ email: string; password: string; name: string; id: string }> = []

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email, password) => {
        const user = users.find((u) => u.email === email && u.password === password)
        if (user) {
          set({
            user: { id: user.id, email: user.email, name: user.name },
            isAuthenticated: true,
          })
          return true
        }
        return false
      },
      signup: (email, password, name) => {
        const exists = users.find((u) => u.email === email)
        if (exists) {
          return false
        }
        const newUser = {
          id: Date.now().toString(),
          email,
          password,
          name,
        }
        users.push(newUser)
        set({
          user: { id: newUser.id, email: newUser.email, name: newUser.name },
          isAuthenticated: true,
        })
        return true
      },
      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)

