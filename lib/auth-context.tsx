'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import localforage from 'localforage'
import { initializeSeedData } from './storage'

export interface User {
  id: string
  name: string
  fullName: string
  phone: string
  email?: string
  role: 'employer' | 'freelancer' | 'student' | 'guest'
  avatar?: string
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (phone: string, password: string) => Promise<boolean>
  signup: (data: SignupData) => Promise<boolean>
  logout: () => void
  continueAsGuest: () => void
}

export interface SignupData {
  name: string
  phone: string
  email?: string
  password: string
  role: 'employer' | 'freelancer' | 'student'
  avatar?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize seed data first
    initializeSeedData()
    // Load user from storage on mount
    loadUser()
  }, [])

  const loadUser = async () => {
    try {
      const storedUser = await localforage.getItem<User>('currentUser')
      if (storedUser) {
        setUser(storedUser)
      }
    } catch (error) {
      console.error('[v0] Error loading user:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (data: SignupData): Promise<boolean> => {
    try {
      // Get existing users
      const users = await localforage.getItem<Record<string, any>>('users') || {}
      
      // Check if phone already exists
      if (users[data.phone]) {
        return false
      }

      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        name: data.name,
        fullName: data.name,
        phone: data.phone,
        email: data.email,
        role: data.role,
        avatar: data.avatar,
        createdAt: new Date().toISOString(),
      }

      // Store password separately (in real app, hash this!)
      users[data.phone] = {
        ...newUser,
        password: data.password, // NOTE: In production, hash this!
      }

      await localforage.setItem('users', users)
      await localforage.setItem('currentUser', newUser)
      setUser(newUser)
      return true
    } catch (error) {
      console.error('[v0] Signup error:', error)
      return false
    }
  }

  const login = async (phone: string, password: string): Promise<boolean> => {
    try {
      const users = await localforage.getItem<Record<string, any>>('users') || {}
      const userData = users[phone]

      if (userData && userData.password === password) {
        const { password: _, ...userWithoutPassword } = userData
        await localforage.setItem('currentUser', userWithoutPassword)
        setUser(userWithoutPassword)
        return true
      }
      return false
    } catch (error) {
      console.error('[v0] Login error:', error)
      return false
    }
  }

  const logout = async () => {
    try {
      await localforage.removeItem('currentUser')
      setUser(null)
    } catch (error) {
      console.error('[v0] Logout error:', error)
    }
  }

  const continueAsGuest = () => {
    const guestUser: User = {
      id: 'guest',
      name: 'زائر',
      fullName: 'زائر',
      phone: '',
      role: 'guest',
      createdAt: new Date().toISOString(),
    }
    setUser(guestUser)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, continueAsGuest }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
