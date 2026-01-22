import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'

import api from '../utils/api'
import type { User, AuthState } from '../types'

/* -------------------- Context Type -------------------- */

export interface AuthContextType extends AuthState {
  login: (
    email: string,
    password: string,
    role: 'CUSTOMER' | 'MERCHANT'
  ) => Promise<void>

  register: (
    email: string,
    password: string,
    name: string,
    role: 'CUSTOMER' | 'MERCHANT',
    phone: string,
    tempToken: string
  ) => Promise<void>

  logout: () => void
  loading: boolean
}

/* -------------------- Context -------------------- */

export const AuthContext = createContext<AuthContextType | null>(null)

/* -------------------- Hook -------------------- */

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

/* -------------------- Provider -------------------- */

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  })

  const [loading, setLoading] = useState<boolean>(true)

  /* -------- Load auth from localStorage -------- */
  useEffect(() => {
    const token = localStorage.getItem('vegkart_token')
    const userStr = localStorage.getItem('vegkart_user')

    if (token && userStr) {
      try {
        const user: User = JSON.parse(userStr)
        setAuthState({
          user,
          token,
          isAuthenticated: true,
        })
      } catch {
        localStorage.removeItem('vegkart_token')
        localStorage.removeItem('vegkart_user')
      }
    }

    setLoading(false)
  }, [])

  /* -------------------- Login -------------------- */
  const login = async (
    email: string,
    password: string,
    _role: 'CUSTOMER' | 'MERCHANT'
  ) => {
    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      })

      const { user, token } = response.data as {
        user: User
        token: string
      }

      localStorage.setItem('vegkart_token', token)
      localStorage.setItem('vegkart_user', JSON.stringify(user))

      setAuthState({
        user,
        token,
        isAuthenticated: true,
      })
    } catch (error: any) {
      console.error('Login error:', error)
      throw error
    }
  }

  /* -------------------- Register -------------------- */
  const register = async (
    email: string,
    password: string,
    name: string,
    role: 'CUSTOMER' | 'MERCHANT',
    phone: string,
    tempToken: string
  ) => {
    try {
      const response = await api.post('/auth/register', {
        email,
        password,
        name,
        role,
        phone,
        tempToken,
      })

      const { user, token } = response.data as {
        user: User
        token: string
      }

      localStorage.setItem('vegkart_token', token)
      localStorage.setItem('vegkart_user', JSON.stringify(user))

      setAuthState({
        user,
        token,
        isAuthenticated: true,
      })
    } catch (error: any) {
      console.error('Registration error:', error)
      throw error
    }
  }

  /* -------------------- Logout -------------------- */
  const logout = () => {
    localStorage.removeItem('vegkart_token')
    localStorage.removeItem('vegkart_user')

    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
    })
  }

  /* -------------------- Provider -------------------- */
  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
